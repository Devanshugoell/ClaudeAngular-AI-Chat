import {
  AfterViewChecked,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { Message } from '../../models/chat.models';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chat-container',
  templateUrl: './chat-container.component.html',
  standalone: false,
})
export class ChatContainerComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesEl') messagesEl!: ElementRef<HTMLDivElement>;

  messages: Message[] = [];
  chatHistory: { role: string; content: string }[] = [];
  inputValue = '';
  isStreaming = false;
  private shouldScroll = false;

  private subs: Subscription[] = [];

  constructor(private chatService: ChatService, private ngZone: NgZone) {}

  ngOnInit(): void {
    // Listen for active conversation changes (covers both new chats loaded from sidebar and initial load)
    this.subs.push(
      this.chatService.activeConversationId$.subscribe(id => {
        if (!id) return;

        const pending = this.chatService.consumePendingMessage();
        if (pending) {
          this.ngZone.run(() => {
            this.messages = [];
            this.chatHistory = [];
          });
          this.sendMessage(pending);
        } else {
          const conv = this.chatService.getConversation(id);
          if (conv) {
            this.ngZone.run(() => {
              this.messages = [...conv.messages];
              this.chatHistory = conv.messages.map(m => ({ role: m.role, content: m.content }));
              this.shouldScroll = true;
            });
          }
        }
      })
    );

    this.subs.push(
      this.chatService.isStreaming$.subscribe(v => {
        this.ngZone.run(() => (this.isStreaming = v));
      })
    );
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  get currentModel() {
    return this.chatService.getCurrentModelInfo();
  }

  toggleModel(): void {
    this.chatService.toggleModel();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSend();
    }
  }

  onSend(): void {
    const msg = this.inputValue.trim();
    if (!msg || this.isStreaming) return;
    this.inputValue = '';
    this.resetTextareaHeight();
    this.sendMessage(msg);
  }

  async sendMessage(content: string): Promise<void> {
    const userMsg: Message = { id: this.chatService.genId(), role: 'user', content };
    const assistantMsg: Message = { id: this.chatService.genId(), role: 'assistant', content: '' };

    this.ngZone.run(() => {
      this.messages = [...this.messages, userMsg, assistantMsg];
      this.chatHistory = [...this.chatHistory, { role: 'user', content }];
      this.shouldScroll = true;
    });

    const convId = this.chatService.activeConversationId!;

    const result = await this.chatService.sendMessage(
      this.chatHistory,
      (fullText) => {
        this.ngZone.run(() => {
          const msgs = [...this.messages];
          const idx = msgs.findIndex(m => m.id === assistantMsg.id);
          if (idx !== -1) msgs[idx] = { ...msgs[idx], content: fullText };
          this.messages = msgs;
          this.shouldScroll = true;
        });
      },
      (error) => {
        this.ngZone.run(() => {
          const msgs = [...this.messages];
          const idx = msgs.findIndex(m => m.id === assistantMsg.id);
          if (idx !== -1) msgs[idx] = { ...msgs[idx], content: `Error: ${error}`, isError: true };
          this.messages = msgs;
          // Remove user message from history so user can retry
          this.chatHistory = this.chatHistory.slice(0, -1);
        });
      }
    );

    if (result !== null) {
      this.chatHistory = [...this.chatHistory, { role: 'assistant', content: result }];
      this.chatService.updateConversation(convId, this.messages);
    }
  }

  trackById(_: number, msg: Message): string {
    return msg.id;
  }

  autoResize(event: Event): void {
    const el = event.target as HTMLTextAreaElement;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 150) + 'px';
  }

  private resetTextareaHeight(): void {
    const el = document.getElementById('chatInput') as HTMLTextAreaElement | null;
    if (el) { el.style.height = 'auto'; }
  }

  private scrollToBottom(): void {
    try {
      const el = this.messagesEl?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    } catch {}
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
}
