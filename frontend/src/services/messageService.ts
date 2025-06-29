import { Message, Conversation } from '../types/message';
import { api } from './api';

export const messageService = {
  async getConversations(): Promise<Conversation[]> {
    const response = await api.get('/messages/conversations');
    return response.data;
  },

  async getMessages(conversationId: string): Promise<Message[]> {
    const response = await api.get(`/messages/conversations/${conversationId}`);
    return response.data;
  },

  async sendMessage(conversationId: string, content: string): Promise<Message> {
    const response = await api.post(`/messages/conversations/${conversationId}`, {
      content,
    });
    return response.data;
  },

  async markAsRead(messageId: string): Promise<void> {
    await api.post(`/messages/${messageId}/read`);
  },

  async createConversation(propertyId: string, receiverId: string): Promise<Conversation> {
    const response = await api.post('/messages/conversations', {
      propertyId,
      receiverId,
    });
    return response.data;
  },
}; 