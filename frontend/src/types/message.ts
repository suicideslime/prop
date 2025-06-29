import { User } from './user';
import { Property } from './property';

export interface Message {
  id: string;
  sender: User;
  receiver: User;
  property: Property;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  property: Property;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
} 