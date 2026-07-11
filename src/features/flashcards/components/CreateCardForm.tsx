"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import type { CreateFlashcardInput } from "@/src/types/flashcards";

export function CreateCardForm({
  isSubmitting = false,
  onCreate,
}: {
  isSubmitting?: boolean;
  onCreate: (input: CreateFlashcardInput) => Promise<unknown>;
}) {
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const trimmedFront = front.trim();
    const trimmedBack = back.trim();

    if (!trimmedFront || !trimmedBack) {
      setFormError("Both question and answer are required.");
      return;
    }

    try {
      await onCreate({ front: trimmedFront, back: trimmedBack });
      setFront("");
      setBack("");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Unable to create flashcard.",
      );
    }
  }

  return (
    <form
      className="rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
      onSubmit={handleSubmit}
    >
      <h2 className="font-h3 text-h3 text-primary">Add manual card</h2>
      <div className="mt-4 grid gap-4">
        <Input
          label="Question"
          name="front"
          onChange={(event) => setFront(event.target.value)}
          placeholder="What is active recall?"
          required
          value={front}
        />
        <Input
          label="Answer"
          name="back"
          onChange={(event) => setBack(event.target.value)}
          placeholder="Retrieving information from memory."
          required
          value={back}
        />
        {formError ? (
          <p className="text-sm font-semibold text-error">{formError}</p>
        ) : null}
        <Button isLoading={isSubmitting} type="submit">
          Add card
        </Button>
      </div>
    </form>
  );
}
