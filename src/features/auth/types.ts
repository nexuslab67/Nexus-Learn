import type {
  AuthResponse,
  AuthUser,
  EmailLoginInput,
  EmailSignupInput,
  PhoneLoginInput,
  PhoneSignupInput,
} from "@/src/types/auth";

export type AuthIdentifierMode = "email" | "phone";

export type LoginFormValues = EmailLoginInput | PhoneLoginInput;

export type SignupFormValues = EmailSignupInput | PhoneSignupInput;

export interface UseAuthState {
  user: AuthUser | null;
  isInitializing: boolean;
  isSubmitting: boolean;
  error: string | null;
}

export interface UseAuthResult extends UseAuthState {
  login: (values: LoginFormValues) => Promise<AuthResponse>;
  signup: (values: SignupFormValues) => Promise<AuthResponse>;
  logout: () => void;
  clearError: () => void;
}
