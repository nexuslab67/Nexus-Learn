"use client";

import { useCallback, useEffect, useState } from "react";
import {
  clearAuthSession,
  getStoredUserProfile,
  login as loginRequest,
  signup as signupRequest,
} from "@/src/lib/api/auth";
import type { AuthUser } from "@/src/types/auth";
import type { LoginFormValues, SignupFormValues, UseAuthResult } from "../types";

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setUser(getStoredUserProfile());
    setIsInitializing(false);
  }, []);

  const login = useCallback(async (values: LoginFormValues) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await loginRequest(values);
      setUser(response.data.user);
      return response;
    } catch (caughtError) {
      const message = getErrorMessage(caughtError);
      setError(message);
      throw caughtError;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const signup = useCallback(async (values: SignupFormValues) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await signupRequest(values);
      setUser(response.data.user);
      return response;
    } catch (caughtError) {
      const message = getErrorMessage(caughtError);
      setError(message);
      throw caughtError;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearAuthSession();
    setUser(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    user,
    isInitializing,
    isSubmitting,
    error,
    login,
    signup,
    logout,
    clearError,
  };
}
