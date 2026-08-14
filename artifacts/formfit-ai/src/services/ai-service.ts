import { AIConversation } from '@/types';

class AIService {
  async getConversation(_userId: string, _conversationId: string): Promise<AIConversation | null> {
    // TODO: Replace with actual API call
    // return request<AIConversation>(`/ai/conversations/${conversationId}`);
    return null;
  }

  async sendMessage(_conversationId: string, _message: string): Promise<AIConversation> {
    // TODO: Replace with actual API call
    // return request<AIConversation>(`/ai/conversations/${conversationId}/messages`, { method: 'POST', body: JSON.stringify({ message }) });
    throw new Error('AI messaging not implemented');
  }

  async startConversation(_userId: string, _exerciseId?: string): Promise<AIConversation> {
    // TODO: Replace with actual API call
    // return request<AIConversation>('/ai/conversations', { method: 'POST', body: JSON.stringify({ userId, exerciseId }) });
    throw new Error('AI conversation not implemented');
  }
}

export const aiService = new AIService();
