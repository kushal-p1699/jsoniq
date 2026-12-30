"use client";

import {
  AlertCircle,
  CheckCircle2,
  CircleDashed,
  Info,
  Keyboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type {
  DocumentStats,
  IndentOption,
  ValidationResult,
} from "@/lib/json-utils";

interface StatusBarProps {
  validation: ValidationResult;
  stats: DocumentStats;
  cursor: { line: number; column: number };
  indent: IndentOption;
  onJumpToError: () => void;
  onValidate: () => void;
  onOpenShortcuts: () => void;
}

const INDENT_LABELS: Record<IndentOption, string> = {
  "2": "Spaces: 2",
  "4": "Spaces: 4",
  tab: "Tabs",
};

export function StatusBar({
  validation,
  stats,
  cursor,
  indent,
  onJumpToError,
  onValidate,
  onOpenShortcuts,
}: StatusBarProps) {
  return (
    <footer
      aria-label="Editor status bar"
      className="flex h-8 shrink-0 items-center justify-between gap-3 border-t border-border bg-chrome px-3 text-[11px] text-muted-foreground sm:px-4"
    >
      <div
        className="flex min-w-0 items-center gap-2"
        role="status"
        aria-live="polite"
      >
        {validation.status === "valid" && (
          <span
            id="status-indicator"
            className="inline-flex items-center gap-1.5 font-medium text-status-valid"
          >
            <CheckCircle2 className="size-3" />
            <span>Valid JSON</span>
            {validation.rootType && (
              <span className="hidden font-mono font-normal text-muted-foreground sm:inline">
                · {validation.rootType}
              </span>
            )}
          </span>
        )}

        {validation.status === "invalid" && (
          <button
            id="status-indicator"
            type="button"
            onClick={onJumpToError}
            className="inline-flex items-center gap-1.5 truncate font-medium text-status-error hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <AlertCircle className="size-3 shrink-0" />
            <span className="truncate">
              Invalid JSON
              {validation.line !== undefined && validation.column !== undefined
                ? ` · Ln ${validation.line}, Col ${validation.column}`
                : ""}
            </span>
          </button>
        )}

        {validation.status === "skipped" && (
          <button
            id="status-indicator"
            type="button"
            onClick={onValidate}
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Info className="size-3" />
            <span>Large input — click Validate</span>
          </button>
        )}

        {validation.status === "empty" && (
          <span
            id="status-indicator"
            className="inline-flex items-center gap-1.5 text-muted-foreground"
          >
            <CircleDashed className="size-3" />
            <span>Ready</span>
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3 font-mono tabular-nums">
        <span className="hidden sm:inline">
          Ln {cursor.line}, Col {cursor.column}
        </span>
        {stats.lines > 0 && (
          <span className="hidden md:inline">
            {stats.lines.toLocaleString()} {stats.lines === 1 ? "line" : "lines"}
          </span>
        )}
        <span id="status-byte-size">{stats.formattedBytes}</span>
        <span className="hidden lg:inline">{INDENT_LABELS[indent]}</span>
        <span className="h-3.5 w-px bg-border" aria-hidden="true" />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-shortcuts"
              variant="ghost"
              size="icon-xs"
              onClick={onOpenShortcuts}
              aria-label="Keyboard shortcuts"
              className="text-muted-foreground hover:text-foreground"
            >
              <Keyboard className="size-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="top">
            Shortcuts <span className="ml-1 font-mono opacity-75">?</span>
          </TooltipContent>
        </Tooltip>
      </div>
    </footer>
  );
}
