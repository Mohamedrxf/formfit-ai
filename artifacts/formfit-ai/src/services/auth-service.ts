import { User } from '@/types';

class AuthService {
  async login(_email: string, _password: string): Promise<User> {
    // TODO: Replace with actual API call
    // return request<User>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    throw new Error('Authentication not implemented');
  }

  async register(_email: string, _password: string, _name: string): Promise<User> {
    // TODO: Replace with actual API call
    // return request<User>('/auth/register', { method: 'POST', body: JSON.stringify({ email, password, name }) });
    throw new Error('Registration not implemented');
  }

  async logout(): Promise<void> {
    // TODO: Replace with actual API call
    // return request<void>('/auth/logout', { method: 'POST' });
    throw new Error('Logout not implemented');
  }
}

export const authService = new AuthService();
