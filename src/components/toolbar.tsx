"use client";

import {
  Braces,
  Check,
  CheckCheck,
  Copy,
  FileJson,
  Keyboard,
  Minimize2,
  MoreHorizontal,
  Trash2,
  WrapText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  wordWrap: boolean;
  onToggleWordWrap: () => void;
  hasContent: boolean;
  copied: boolean;
  isMac: boolean;
  onFormat: () => void;
  onMinify: () => void;
  onValidate: () => void;
  onCopy: () => void;
  onLoadSample: () => void;
  onClear: () => void;
  onOpenShortcuts: () => void;
}

export function Toolbar({
  indent,
  onIndentChange,
  wordWrap,
  onToggleWordWrap,
  hasContent,
  copied,
  isMac,
  onFormat,
  onMinify,
  onValidate,
  onCopy,
  onLoadSample,
  onClear,
  onOpenShortcuts,
}: ToolbarProps) {
  const formatHint = formatShortcutHint({ mac: ["⌘", "⇧", "F"], other: ["Ctrl", "Shift", "F"] }, isMac);
  const minifyHint = formatShortcutHint({ mac: ["⌘", "⇧", "M"], other: ["Ctrl", "Shift", "M"] }, isMac);
  const validateHint = formatShortcutHint({ mac: ["⌘", "⌥", "V"], other: ["Ctrl", "Alt", "V"] }, isMac);

  return (
    <div
      role="toolbar"
      aria-label="JSON actions"
      className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border bg-chrome/60 px-2.5 sm:px-3.5"
    >
      {/* Primary actions */}
      <div className="flex items-center gap-1.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-format"
              size="sm"
              onClick={onFormat}
              disabled={!hasContent}
              className="h-7 gap-1.5 px-2.5 text-xs font-medium"
            >
              <Braces className="size-3.5" />
              <span>Format</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Format JSON <span className="ml-1 font-mono opacity-75">{formatHint}</span>
          </TooltipContent>
        </Tooltip>

        <div className="hidden sm:block">
          <Select
            value={indent}
            onValueChange={(value) => onIndentChange(value as IndentOption)}
          >
            <SelectTrigger
              id="indent-select"
              aria-label="Indentation size"
              className="h-7 w-[98px] border-border bg-editor px-2 text-xs shadow-none focus:ring-1"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="start">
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

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-minify"
              variant="outline"
              size="sm"
              onClick={onMinify}
              disabled={!hasContent}
              className="h-7 gap-1.5 bg-editor px-2.5 text-xs font-medium shadow-none"
            >
              <Minimize2 className="size-3.5" />
              <span>Minify</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Minify JSON <span className="ml-1 font-mono opacity-75">{minifyHint}</span>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-validate"
              variant="ghost"
              size="sm"
              onClick={onValidate}
              disabled={!hasContent}
              className="hidden h-7 gap-1.5 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
            >
              <CheckCheck className="size-3.5" />
              <span>Validate</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Validate JSON <span className="ml-1 font-mono opacity-75">{validateHint}</span>
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Utility actions */}
      <div className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="action-copy"
              variant="outline"
              size="sm"
              onClick={onCopy}
              disabled={!hasContent}
              className="h-7 gap-1.5 bg-editor px-2.5 text-xs font-medium shadow-none"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-status-valid" />
                  <span className="text-status-valid">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy</span>
                </>
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Copy JSON to clipboard</TooltipContent>
        </Tooltip>

        <div className="hidden items-center gap-1 sm:flex">
          <div className="mx-1 h-4 w-px bg-border" aria-hidden="true" />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                id="action-sample"
                variant="ghost"
                size="sm"
                onClick={onLoadSample}
                className="h-7 gap-1.5 px-2 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <FileJson className="size-3.5" />
                <span className="hidden md:inline">Sample</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Load sample JSON</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                id="action-clear"
                variant="ghost"
                size="sm"
                onClick={onClear}
                disabled={!hasContent}
                className="h-7 gap-1.5 px-2 text-xs font-medium text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="size-3.5" />
                <span className="hidden md:inline">Clear</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Clear editor</TooltipContent>
          </Tooltip>

          <div className="mx-1 h-4 w-px bg-border" aria-hidden="true" />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                id="action-wrap"
                variant={wordWrap ? "secondary" : "ghost"}
                size="icon-sm"
                onClick={onToggleWordWrap}
                aria-label="Toggle line wrapping"
                aria-pressed={wordWrap}
                className="text-muted-foreground hover:text-foreground"
              >
                <WrapText className="size-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Word wrap: {wordWrap ? "On" : "Off"}
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                id="action-shortcuts"
                variant="ghost"
                size="icon-sm"
                onClick={onOpenShortcuts}
                aria-label="Keyboard shortcuts"
                className="text-muted-foreground hover:text-foreground"
              >
                <Keyboard className="size-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Shortcuts <span className="ml-1 font-mono opacity-75">?</span>
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Mobile overflow menu */}
        <div className="sm:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                id="action-mobile-more"
                variant="ghost"
                size="icon-sm"
                aria-label="More actions"
                className="text-muted-foreground hover:text-foreground"
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem onClick={onValidate} disabled={!hasContent}>
                <CheckCheck className="size-3.5" />
                Validate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onLoadSample}>
                <FileJson className="size-3.5" />
                Load sample
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onToggleWordWrap}>
                <WrapText className="size-3.5" />
                Word wrap: {wordWrap ? "On" : "Off"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onIndentChange("2")}>
                <span className="flex w-full items-center justify-between text-xs">
                  Indent: 2 spaces
                  {indent === "2" && <Check className="size-3.5" />}
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onIndentChange("4")}>
                <span className="flex w-full items-center justify-between text-xs">
                  Indent: 4 spaces
                  {indent === "4" && <Check className="size-3.5" />}
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onIndentChange("tab")}>
                <span className="flex w-full items-center justify-between text-xs">
                  Indent: Tab
                  {indent === "tab" && <Check className="size-3.5" />}
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onOpenShortcuts}>
                <Keyboard className="size-3.5" />
                Shortcuts
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={onClear}
                disabled={!hasContent}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="size-3.5" />
                Clear editor
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
