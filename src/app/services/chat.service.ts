import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AiModel, Conversation, Message } from '../models/chat.models';

declare var puter: any;

@Injectable({ providedIn: 'root' })
export class ChatService {
  readonly models: AiModel[] = [
    { apiName: 'claude-sonnet-4', displayName: 'Claude Sonnet 4', shortName: 'Sonnet 4' },
    { apiName: 'claude-opus-4', displayName: 'Claude Opus 4', shortName: 'Opus 4' },
    { apiName: 'claude-3-7-sonnet', displayName: 'Claude 3.7 Sonnet', shortName: 'Sonnet 3.7' },
  ];

  private currentModelSubject = new BehaviorSubject<string>(this.models[0].apiName);
  readonly currentModel$ = this.currentModelSubject.asObservable();

  private conversationsSubject = new BehaviorSubject<Conversation[]>([]);
  readonly conversations$ = this.conversationsSubject.asObservable();

  private activeConversationIdSubject = new BehaviorSubject<string | null>(null);
  readonly activeConversationId$ = this.activeConversationIdSubject.asObservable();

  private isStreamingSubject = new BehaviorSubject<boolean>(false);
  readonly isStreaming$ = this.isStreamingSubject.asObservable();

  /** Stores the first message to be sent after a new chat is started */
  pendingMessage: string | null = null;

  get currentModelApiName(): string {
    return this.currentModelSubject.value;
  }

  get conversations(): Conversation[] {
    return this.conversationsSubject.value;
  }

  get activeConversationId(): string | null {
    return this.activeConversationIdSubject.value;
  }

  get isStreaming(): boolean {
    return this.isStreamingSubject.value;
  }

  getCurrentModelInfo(): AiModel {
    return this.models.find(m => m.apiName === this.currentModelApiName) ?? this.models[0];
  }

  toggleModel(): void {
    const idx = this.models.findIndex(m => m.apiName === this.currentModelApiName);
    this.currentModelSubject.next(this.models[(idx + 1) % this.models.length].apiName);
  }

  startNewChat(): void {
    this.currentModelSubject.next(this.models[0].apiName);
    this.activeConversationIdSubject.next(null);
    this.pendingMessage = null;
  }

  createConversation(firstMessage: string): string {
    const id = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const title = firstMessage.length > 50 ? firstMessage.substring(0, 50) + '...' : firstMessage;
    const conv: Conversation = {
      id, title, messages: [], timestamp: new Date(), model: this.currentModelApiName,
    };
    this.conversationsSubject.next([conv, ...this.conversations].slice(0, 10));
    this.activeConversationIdSubject.next(id);
    return id;
  }

  getConversation(id: string): Conversation | undefined {
    return this.conversations.find(c => c.id === id);
  }

  loadConversation(id: string): Message[] {
    const conv = this.conversations.find(c => c.id === id);
    if (!conv) return [];
    this.activeConversationIdSubject.next(id);
    this.currentModelSubject.next(conv.model);
    return conv.messages;
  }

  updateConversation(id: string, messages: Message[]): void {
    let convs = this.conversations.map(c =>
      c.id === id ? { ...c, messages: [...messages], timestamp: new Date() } : c
    );
    const idx = convs.findIndex(c => c.id === id);
    if (idx > 0) {
      const [c] = convs.splice(idx, 1);
      convs = [c, ...convs];
    }
    this.conversationsSubject.next(convs);
  }

  consumePendingMessage(): string | null {
    const msg = this.pendingMessage;
    this.pendingMessage = null;
    return msg;
  }

  setStreaming(val: boolean): void {
    this.isStreamingSubject.next(val);
  }

  async authenticate(): Promise<boolean> {
    try {
      if (typeof puter === 'undefined') return false;
      const r = await puter.ai.chat('test', { model: 'claude-sonnet-4' });
      return !!(r?.message?.content || r?.success !== false);
    } catch {
      return false;
    }
  }

  async sendMessage(
    apiHistory: { role: string; content: string }[],
    onChunk: (fullText: string) => void,
    onError: (error: string) => void
  ): Promise<string | null> {
    this.isStreamingSubject.next(true);
    try {
      if (typeof puter === 'undefined') throw new Error('Puter.js not available.');
      const response = await puter.ai.chat(apiHistory, {
        model: this.currentModelApiName,
        stream: true,
      });
      if (response?.success === false) throw new Error('Authentication required. Click Authenticate above.');
      let full = '';
      for await (const part of response) {
        if (part?.text) {
          full += part.text;
          onChunk(full);
        }
      }
      return full;
    } catch (e: any) {
      onError(e.message ?? 'Unknown error');
      return null;
    } finally {
      this.isStreamingSubject.next(false);
    }
  }

  genId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
