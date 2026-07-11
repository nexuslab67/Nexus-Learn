"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import type { CreateDeckInput } from "@/src/types/flashcards";

export function CreateDeckForm({
  isSubmitting = false,
  onCreate,
}: {
  isSubmitting?: boolean;
  onCreate: (input: CreateDeckInput) => Promise<unknown>;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setFormError("Deck name is required.");
      return;
    }

    try {
      await onCreate({
        title: trimmedTitle,
        description: description.trim() || undefined,
      });
      setTitle("");
      setDescription("");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Unable to create deck.",
      );
    }
  }

  return (
    <form
      className="rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
      onSubmit={handleSubmit}
    >
      <h2 className="font-h3 text-h3 text-primary">Create deck</h2>
      <div className="mt-4 grid gap-4">
        <Input
          label="Deck name"
          name="title"
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Organic chemistry review"
          required
          value={title}
        />
        <Input
          label="Description"
          name="description"
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Optional study note"
          value={description}
        />
        {formError ? (
          <p className="text-sm font-semibold text-error">{formError}</p>
        ) : null}
        <Button isLoading={isSubmitting} type="submit">
          Create deck
        </Button>
      </div>
    </form>
  );
}
