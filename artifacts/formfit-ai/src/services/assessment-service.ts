import { Assessment } from '@/types';

class AssessmentService {
  async getAssessment(_userId: string): Promise<Assessment | null> {
    // TODO: Replace with actual API call
    // return request<Assessment>(`/assessment/${userId}`);
    return null;
  }

  async submitAssessment(_responses: Record<string, unknown>): Promise<Assessment> {
    // TODO: Replace with actual API call
    // return request<Assessment>('/assessment', { method: 'POST', body: JSON.stringify(responses) });
    throw new Error('Assessment submission not implemented');
  }
}

export const assessmentService = new AssessmentService();
