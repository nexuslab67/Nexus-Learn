"use client";

import { useEffect, type ReactNode } from "react";
import { Button } from "./Button";

export interface ModalProps {
  children: ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function Modal({
  children,
  className = "",
  isOpen,
  onClose,
  title,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      role="dialog"
    >
      <button
        aria-label="Close modal"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />
      <section
        className={`relative w-full max-w-lg rounded-lg border border-outline-variant bg-surface-primary p-6 shadow-2xl shadow-black/40 ${className}`}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          {title ? (
            <h2 className="font-h3 text-h3 text-on-surface">{title}</h2>
          ) : null}
          <Button
            aria-label="Close modal"
            className="ml-auto min-h-9 px-3"
            onClick={onClose}
            variant="ghost"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              close
            </span>
          </Button>
        </div>
        {children}
      </section>
    </div>
  );
}
