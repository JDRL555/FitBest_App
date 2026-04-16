export type AuthRoutes = 'login' | 'logout';

export type LoginRequest = {
  email: string;
  password: string;
};