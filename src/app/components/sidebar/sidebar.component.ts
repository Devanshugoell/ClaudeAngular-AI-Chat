import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { Conversation } from '../../models/chat.models';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  standalone: false,
})
export class SidebarComponent implements OnInit {
  @Output() newChat = new EventEmitter<void>();
  @Output() loadConversation = new EventEmitter<string>();
  @Output() closeSidebar = new EventEmitter<void>();

  conversations$!: Observable<Conversation[]>;
  activeConversationId$!: Observable<string | null>;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.conversations$ = this.chatService.conversations$;
    this.activeConversationId$ = this.chatService.activeConversationId$;
  }

  onNewChat(): void {
    this.newChat.emit();
  }

  onLoadConversation(id: string): void {
    this.loadConversation.emit(id);
  }

  onClose(): void {
    this.closeSidebar.emit();
  }
}
