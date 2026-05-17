import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ChatService } from './services/chat.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {
  sidebarOpen = false;
  activeConversationId$!: Observable<string | null>;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.activeConversationId$ = this.chatService.activeConversationId$;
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
