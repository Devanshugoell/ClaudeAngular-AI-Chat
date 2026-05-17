import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Message, MessagePart } from '../../models/chat.models';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  standalone: false,
})
export class MessageComponent implements OnChanges {
  @Input() message!: Message;

  parts: MessagePart[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['message']) {
      this.parts = this.parseContent(this.message.content);
    }
  }

  private parseContent(content: string): MessagePart[] {
    if (!content) return [];
    const parts: MessagePart[] = [];
    const regex = /```(\w*)\n?([\s\S]*?)```/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        const text = content.substring(lastIndex, match.index).trim();
        if (text) parts.push({ type: 'text', content: text });
      }
      parts.push({ type: 'code', language: match[1] || 'text', content: match[2].trim() });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      const text = content.substring(lastIndex).trim();
      if (text) parts.push({ type: 'text', content: text });
    }

    if (parts.length === 0 && content) {
      parts.push({ type: 'text', content });
    }
    return parts;
  }
}
