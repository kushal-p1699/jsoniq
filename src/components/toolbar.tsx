"use client";

import { Braces, Minimize2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { IndentOption } from "@/lib/json-utils";
import { formatShortcutHint } from "@/lib/shortcuts";

interface ToolbarProps {
  indent: IndentOption;
  onIndentChange: (value: IndentOption) => void;
  hasContent: boolean;
  isMac: boolean;
  onFormat: () => void;
  onMinify: () => void;
  onClear: () => void;
}

export function Toolbar({
  indent,
  onIndentChange,
  hasContent,
  isMac,
  onFormat,
  onMinify,
  onClear,
}: ToolbarProps) {
  const formatHint = formatShortcutHint(
    { mac: ["⌘", "⇧", "F"], other: ["Ctrl", "Shift", "F"] },
    isMac
  );
  const minifyHint = formatShortcutHint(
    { mac: ["⌘", "⇧", "M"], other: ["Ctrl", "Shift", "M"] },
    isMac
  );

  return (
    <div
      role="toolbar"
      aria-label="JSON actions"
      className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border bg-chrome/60 px-3 sm:px-4"
    >
      {/* Left: indentation selector only */}
      <div className="flex items-center">
        <Select
          value={indent}
          onValueChange={(value) => onIndentChange(value as IndentOption)}
        >
          <SelectTrigger
            id="indent-select"
            size="sm"
            aria-label="Indentation size"
            className="w-[98px] border-border bg-editor px-2.5 py-0 text-xs shadow-none focus-visible:ring-1"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" align="start" sideOffset={4}>
            <SelectItem value="2" className="text-xs">
              2 spaces
            </SelectItem>
            <SelectItem value="4" className="text-xs">
              4 spaces
            </SelectItem>
            <SelectItem value="tab" className="text-xs">
              Tab
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Right: Format (primary), Minify (white/outline), Clear (danger) */}
      <div className="flex items-center gap-1.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-format"
              size="sm"
              onClick={onFormat}
              disabled={!hasContent}
              className="gap-1.5 px-2.5 text-xs font-medium has-[>svg]:px-2.5"
            >
              <Braces className="size-3.5" />
              <span>Format</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Format JSON{" "}
            <span className="ml-1 font-mono opacity-75">{formatHint}</span>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-minify"
              variant="outline"
              size="sm"
              onClick={onMinify}
              disabled={!hasContent}
              className="gap-1.5 bg-editor px-2.5 text-xs font-medium shadow-none has-[>svg]:px-2.5"
            >
              <Minimize2 className="size-3.5" />
              <span>Minify</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Minify JSON{" "}
            <span className="ml-1 font-mono opacity-75">{minifyHint}</span>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-clear"
              variant="outline"
              size="sm"
              onClick={onClear}
              disabled={!hasContent}
              className="gap-1.5 border-destructive/50 bg-editor px-2.5 text-xs font-medium text-destructive shadow-none hover:border-destructive hover:bg-destructive/10 hover:text-destructive dark:border-destructive/50 dark:bg-editor dark:hover:border-destructive dark:hover:bg-destructive/15 has-[>svg]:px-2.5"
            >
              <Trash2 className="size-3.5" />
              <span>Clear</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Clear editor</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
