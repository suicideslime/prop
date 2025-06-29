export type UserRole = 'user' | 'host' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  joinedAt: string;
  updatedAt: string;
} 