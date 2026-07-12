import { apiClient } from "./client";

export type WaitlistRole = "STUDENT" | "PARENT_GUARDIAN" | "TEACHER" | "SCHOOL_INSTITUTION" | "OTHER";
export type WaitlistInterest = "CBT_PRACTICE" | "ARENA" | "FLASHCARDS" | "LEARNING_RESOURCES" | "ANALYTICS" | "SCHOOL_USE";
export interface WaitlistInput { fullName: string; email: string; role: WaitlistRole; interests: WaitlistInterest[]; school?: string; phone?: string; message?: string; receiveUpdates: boolean }
export interface WaitlistResponse { success: true; message: string; entry: { id: string; fullName: string } }
export function joinWaitlist(input: WaitlistInput) { return apiClient.post<WaitlistResponse>("/waitlist", input); }
