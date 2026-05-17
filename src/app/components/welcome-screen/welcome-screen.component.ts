import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ActionButton, AiModel } from '../../models/chat.models';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-welcome-screen',
  templateUrl: './welcome-screen.component.html',
  standalone: false,
})
export class WelcomeScreenComponent implements OnInit, OnDestroy {
  inputValue = '';
  isAuthenticating = false;
  isAuthStatusResolved = false;
  authSuccess = false;
  authError = false;
  isStreaming = false;
  greeting = '';

  readonly actionButtons: ActionButton[] = [
    { label: 'Write', prompt: 'Help me write', icon: 'pi-pencil' },
    { label: 'Learn', prompt: 'Teach me about', icon: 'pi-graduation-cap' },
    { label: 'Code', prompt: 'Help me code', icon: 'pi-code' },
    { label: 'Life stuff', prompt: 'Help me with daily tasks', icon: 'pi-star' },
    { label: 'Connect apps', prompt: 'Help me connect my apps', icon: 'pi-link' },
  ];

  private subs: Subscription[] = [];

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.setGreeting();
    this.subs.push(
      this.chatService.isStreaming$.subscribe(v => (this.isStreaming = v))
    );
    this.resolveInitialAuthState();
  }

  private async resolveInitialAuthState(): Promise<void> {
    this.authError = false;
    try {
      this.authSuccess = !!localStorage.getItem('puter.auth.token');
    } catch {
      this.authSuccess = false;
    } finally {
      this.isAuthStatusResolved = true;
    }
  }

  get currentModel(): AiModel {
    return this.chatService.getCurrentModelInfo();
  }

  setGreeting(): void {
    const h = new Date().getHours();
    if (h < 12) this.greeting = 'Good morning';
    else if (h < 17) this.greeting = 'Good afternoon';
    else this.greeting = 'Good evening';
  }

  onSend(): void {
    const msg = this.inputValue.trim();
    if (!msg || this.isStreaming) return;
    this.inputValue = '';
    this.chatService.pendingMessage = msg;
    this.chatService.createConversation(msg);
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSend();
    }
  }

  onActionBtn(prompt: string): void {
    this.inputValue = prompt;
  }

  toggleModel(): void {
    this.chatService.toggleModel();
  }

  autoResize(event: Event): void {
    const el = event.target as HTMLTextAreaElement;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 150) + 'px';
  }

  async onAuthenticate(): Promise<void> {
    this.isAuthenticating = true;
    this.authError = false;
    this.authSuccess = false;
    try {
      const ok = await this.chatService.authenticate();
      if (ok) {
        this.authSuccess = true;
      } else {
        this.authError = true;
        alert(
          'Authentication failed.\n\n' +
          'Try one of these:\n' +
          '1. Open in Incognito / Private window\n' +
          '2. Disable ad-blockers / privacy extensions\n' +
          '3. Clear cookies for puter.com\n' +
          '4. Allow third-party cookies for puter.com'
        );
      }
    } catch {
      this.authError = true;
    } finally {
      this.isAuthenticating = false;
    }
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
}
