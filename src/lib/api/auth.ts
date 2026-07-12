import { apiClient, AUTH_TOKEN_KEY } from "./client";
import type {
  AuthResponse,
  AuthUser,
  EmailLoginInput,
  EmailSignupInput,
  LoginInput,
  PhoneLoginInput,
  PhoneSignupInput,
  SignupInput,
} from "@/src/types/auth";

const USER_PROFILE_KEY = "nexus_user_profile";

function isBrowser() {
  return typeof window !== "undefined";
}

function persistAuthSession(response: AuthResponse) {
  if (!isBrowser()) {
    return response;
  }

  if (response.token) {
    window.localStorage.setItem(AUTH_TOKEN_KEY, response.token);
  }

  const user = response.data?.user;
  if (user) {
    window.localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(user));
  }

  return response;
}

function getIdentifier(input: LoginInput) {
  if ("identifier" in input) {
    return input.identifier;
  }

  if ("email" in input) {
    return input.email;
  }

  return input.phone;
}

export function getStoredUserProfile() {
  if (!isBrowser()) {
    return null;
  }

  const rawProfile = window.localStorage.getItem(USER_PROFILE_KEY);
  if (!rawProfile) {
    return null;
  }

  try {
    return JSON.parse(rawProfile) as AuthUser;
  } catch {
    window.localStorage.removeItem(USER_PROFILE_KEY);
    return null;
  }
}

export function hasStoredAuthSession() {
  return isBrowser() && Boolean(window.localStorage.getItem(AUTH_TOKEN_KEY));
}

export function clearAuthSession() {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.localStorage.removeItem(USER_PROFILE_KEY);
}

export function clearAuthenticatedBrowserSession() {
  clearAuthSession();
  if (!isBrowser()) return;

  const sessionKeys = Object.keys(window.sessionStorage);
  sessionKeys.forEach((key) => {
    if (key.startsWith("nexus_arena_") || key.startsWith("nexus_cbt_")) {
      window.sessionStorage.removeItem(key);
    }
  });
}

export async function login(input: LoginInput) {
  const response = await apiClient.post<AuthResponse>("/auth/login", {
    identifier: getIdentifier(input),
    password: input.password,
  });

  return persistAuthSession(response);
}

export function loginWithEmail(input: EmailLoginInput) {
  return login(input);
}

export function loginWithPhone(input: PhoneLoginInput) {
  return login(input);
}

export async function signup(input: SignupInput) {
  const response = await apiClient.post<AuthResponse>("/auth/signup", input);
  return persistAuthSession(response);
}

export function signupWithEmail(input: EmailSignupInput) {
  return signup(input);
}

export function signupWithPhone(input: PhoneSignupInput) {
  return signup(input);
}

export { USER_PROFILE_KEY };
