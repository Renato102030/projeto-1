export interface User {
  id: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  name?: string;
  createdAt: Date;
}

export interface AuthResponse {
  user: User;
  token: string;
}
