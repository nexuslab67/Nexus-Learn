export interface AuthUser {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  role?: string;
  xp?: number;
  elo?: number;
}

export interface AuthData {
  user: AuthUser;
}

export interface AuthResponse {
  status?: string;
  message?: string;
  token: string;
  data: AuthData;
}

export interface EmailLoginInput {
  email: string;
  password: string;
}

export interface PhoneLoginInput {
  phone: string;
  password: string;
}

export interface EmailSignupInput {
  name: string;
  email: string;
  password: string;
}

export interface PhoneSignupInput {
  name: string;
  phone: string;
  password: string;
}

export type LoginInput =
  | EmailLoginInput
  | PhoneLoginInput
  | { identifier: string; password: string };

export type SignupInput = EmailSignupInput | PhoneSignupInput;
