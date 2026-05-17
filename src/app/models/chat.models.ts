export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  timestamp: Date;
  model: string;
}

export interface AiModel {
  apiName: string;
  displayName: string;
  shortName: string;
}

export interface MessagePart {
  type: 'text' | 'code';
  content: string;
  language?: string;
}

export interface ActionButton {
  label: string;
  prompt: string;
  icon: string;
}
