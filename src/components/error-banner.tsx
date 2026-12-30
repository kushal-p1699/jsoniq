"use client";

import { AlertCircle, CornerDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ValidationResult } from "@/lib/json-utils";

interface ErrorBannerProps {
  validation: ValidationResult;
  onJumpToError: () => void;
}

export function ErrorBanner({ validation, onJumpToError }: ErrorBannerProps) {
  if (validation.status !== "invalid" || !validation.error) return null;

  return (
    <div
      id="json-error-banner"
      role="alert"
      className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-status-error/25 bg-status-error-bg px-3 py-1.5 text-xs sm:px-4"
    >
      <div className="flex min-w-0 items-start gap-2 sm:items-center">
        <AlertCircle className="mt-0.5 size-3.5 shrink-0 text-status-error sm:mt-0" />
        <div className="min-w-0 leading-snug">
          <span className="font-medium text-status-error">
            {validation.error}
          </span>
          {validation.line !== undefined && validation.column !== undefined && (
            <span className="ml-1.5 font-mono text-[11px] text-status-error/80">
              (Ln {validation.line}, Col {validation.column})
            </span>
          )}
          {validation.hint && (
            <span className="ml-2 hidden text-muted-foreground lg:inline">
              — {validation.hint}
            </span>
          )}
          {validation.hint && (
            <p className="mt-0.5 text-[11px] text-muted-foreground lg:hidden">
              {validation.hint}
            </p>
          )}
        </div>
      </div>

      {validation.offset !== undefined && (
        <Button
          id="jump-to-error-button"
          variant="ghost"
          size="sm"
          onClick={onJumpToError}
          className="h-6 shrink-0 gap-1 rounded px-2 text-[11px] font-medium text-status-error hover:bg-status-error/10 hover:text-status-error"
        >
          <span>Jump</span>
          <CornerDownLeft className="size-3" />
        </Button>
      )}
    </div>
  );
}
