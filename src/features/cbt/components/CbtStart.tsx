"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { ErrorState } from "@/src/components/ui/ErrorState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { getCbtQuizzes, type CbtQuizSummary } from "@/src/lib/api/cbt";
import { cachedRequest } from "@/src/lib/client-cache";
import { useCbtAttempt } from "../hooks/useCbtAttempt";

export function CbtStart() {
  const router = useRouter(); const { error: startError, isSubmitting, startAttempt } = useCbtAttempt();
  const [quizzes,setQuizzes]=useState<CbtQuizSummary[]>([]); const [loading,setLoading]=useState(true); const [error,setError]=useState<string|null>(null); const [selected,setSelected]=useState<string|null>(null);
  const load=useCallback(async()=>{setLoading(true);setError(null);try{const response=await cachedRequest("cbt:quizzes",getCbtQuizzes,60_000);setQuizzes(response.data.quizzes);}catch(e){setError(e instanceof Error?e.message:"Quizzes could not be loaded.");}finally{setLoading(false);}},[]);
  useEffect(()=>{void load();},[load]);
  async function begin(id:string){if(isSubmitting||selected)return;setSelected(id);try{const started=await startAttempt(id);router.push(`/cbt/${started.attempt.id}`);}catch{setSelected(null);}}
  return <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-8"><header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6"><span className="font-label-sm text-secondary">CBT Practice</span><h1 className="mt-3 font-h1 text-h1 text-primary">Choose a practice quiz</h1><p className="mt-3 text-on-surface-variant">Select an available quiz to begin. Nexus Learn uses its ID internally.</p></header>{startError?<ErrorState message={startError} title="Unable to start CBT"/>:null}{loading?<Card><LoadingState message="Loading available quizzes..."/></Card>:error?<ErrorState message={error} onRetry={load} title="Quizzes unavailable"/>:quizzes.length===0?<EmptyState message="No quizzes with questions are currently available." title="No quizzes yet"/>:<div className="grid gap-4 md:grid-cols-2">{quizzes.map(q=><Card className="flex flex-col" key={q.id}><h2 className="font-h3 text-h3 text-primary">{q.title}</h2><p className="mt-2 flex-1 text-on-surface-variant">{q.description||"Practice quiz"}</p><p className="mt-4 text-sm font-semibold text-secondary">{q.questionCount} questions</p><Button className="mt-4" disabled={Boolean(selected)} isLoading={selected===q.id} onClick={()=>void begin(q.id)}>{selected===q.id?"Starting":"Start quiz"}</Button></Card>)}</div>}</section>;
}
