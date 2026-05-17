import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ChatService } from './services/chat.service';
import { ErrorStateService } from './services/error-state.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  private readonly chatService = inject(ChatService);
  private readonly errorStateService = inject(ErrorStateService);

  sidebarOpen = false;
  readonly activeConversationId$: Observable<string | null> = this.chatService.activeConversationId$;
  readonly latestError = this.errorStateService.latestError;

  dismissError(): void {
    this.errorStateService.clearError();
  }

  onNewChat(): void {
    this.chatService.startNewChat();
    this.sidebarOpen = false;
  }

  onLoadConversation(id: string): void {
    this.chatService.loadConversation(id);
    this.sidebarOpen = false;
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
