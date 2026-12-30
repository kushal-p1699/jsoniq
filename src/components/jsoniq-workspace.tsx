"use client";

import * as React from "react";
import { Check, Copy, WrapText } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { ErrorBanner } from "@/components/error-banner";
import { Header } from "@/components/header";
import { JsonEditor, type JsonEditorHandle } from "@/components/json-editor";
import { PrivacyDialog } from "@/components/privacy-dialog";
import { ShortcutsDialog } from "@/components/shortcuts-dialog";
import { StatusBar } from "@/components/status-bar";
import { Toolbar } from "@/components/toolbar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  formatJson,
  getDocumentStats,
  getValidationDebounceMs,
  minifyJson,
  validateJson,
  type IndentOption,
  type ValidationResult,
} from "@/lib/json-utils";
import { useIsMac, useIsMounted } from "@/lib/use-client";

const EMPTY_VALIDATION: ValidationResult = { status: "empty", valid: false };

export function JsoniqWorkspace() {
  const { resolvedTheme } = useTheme();
  const mounted = useIsMounted();
  const isMac = useIsMac();

  const editorRef = React.useRef<JsonEditorHandle | null>(null);
  const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const validateTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const [value, setValue] = React.useState("");
  const [indent, setIndent] = React.useState<IndentOption>("2");
  const [wordWrap, setWordWrap] = React.useState(false);
  const [validation, setValidation] = React.useState<ValidationResult>(EMPTY_VALIDATION);
  const [cursor, setCursor] = React.useState({ line: 1, column: 1 });
  const [copied, setCopied] = React.useState(false);
  const [shortcutsOpen, setShortcutsOpen] = React.useState(false);
  const [privacyOpen, setPrivacyOpen] = React.useState(false);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (validateTimerRef.current) clearTimeout(validateTimerRef.current);
    };
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;
  const hasContent = value.length > 0;

  const stats = React.useMemo(() => getDocumentStats(value), [value]);

  const scheduleValidation = React.useCallback((nextText: string) => {
    if (validateTimerRef.current) {
      clearTimeout(validateTimerRef.current);
      validateTimerRef.current = null;
    }

    if (!nextText.trim()) {
      setValidation(EMPTY_VALIDATION);
      return;
    }

    const delay = getValidationDebounceMs(nextText.length);
    if (delay === null) {
      setValidation({ status: "skipped", valid: false });
      return;
    }

    validateTimerRef.current = setTimeout(() => {
      setValidation(validateJson(nextText));
    }, delay);
  }, []);

  const handleEditorChange = React.useCallback(
    (nextText: string) => {
      setValue(nextText);
      scheduleValidation(nextText);
    },
    [scheduleValidation]
  );

  const handleJumpToError = React.useCallback(() => {
    if (validation.offset !== undefined) {
      editorRef.current?.jumpToOffset(validation.offset);
    }
  }, [validation.offset]);

  const handleFormat = React.useCallback(() => {
    const current = editorRef.current?.getValue() ?? value;
    if (!current.trim()) return;

    const result = formatJson(current, indent);
    if (result.ok && result.output !== undefined) {
      if (result.output === current) {
        setValidation({ status: "valid", valid: true, rootType: validateJson(current).rootType });
        toast.success("Already formatted");
        return;
      }
      if (validateTimerRef.current) clearTimeout(validateTimerRef.current);
      editorRef.current?.replaceAll(result.output);
      setValue(result.output);
      setValidation({
        status: "valid",
        valid: true,
        rootType: validateJson(result.output).rootType,
      });
      toast.success("Formatted JSON");
    } else if (result.error) {
      setValidation(result.error);
      toast.error(result.error.error ?? "Invalid JSON", {
        description:
          result.error.line !== undefined
            ? `Line ${result.error.line}, Column ${result.error.column}`
            : undefined,
      });
      if (result.error.offset !== undefined) {
        editorRef.current?.jumpToOffset(result.error.offset);
      }
    }
  }, [indent, value]);

  const handleMinify = React.useCallback(() => {
    const current = editorRef.current?.getValue() ?? value;
    if (!current.trim()) return;

    const result = minifyJson(current);
    if (result.ok && result.output !== undefined) {
      if (validateTimerRef.current) clearTimeout(validateTimerRef.current);
      editorRef.current?.replaceAll(result.output);
      setValue(result.output);
      setValidation({
        status: "valid",
        valid: true,
        rootType: validateJson(result.output).rootType,
      });
      toast.success("Minified JSON");
    } else if (result.error) {
      setValidation(result.error);
      toast.error(result.error.error ?? "Invalid JSON", {
        description:
          result.error.line !== undefined
            ? `Line ${result.error.line}, Column ${result.error.column}`
            : undefined,
      });
      if (result.error.offset !== undefined) {
        editorRef.current?.jumpToOffset(result.error.offset);
      }
    }
  }, [value]);

  const handleValidate = React.useCallback(() => {
    const current = editorRef.current?.getValue() ?? value;
    if (validateTimerRef.current) clearTimeout(validateTimerRef.current);
    const result = validateJson(current);
    setValidation(result);

    if (result.status === "valid") {
      toast.success("Valid JSON", {
        description: result.rootType ? `Root type: ${result.rootType}` : undefined,
      });
    } else if (result.status === "invalid") {
      toast.error(result.error ?? "Invalid JSON", {
        description:
          result.line !== undefined
            ? `Line ${result.line}, Column ${result.column}`
            : undefined,
      });
      if (result.offset !== undefined) {
        editorRef.current?.jumpToOffset(result.offset);
      }
    }
  }, [value]);

  const handleCopy = React.useCallback(async () => {
    const current = editorRef.current?.getValue() ?? value;
    if (!current) return;

    try {
      await navigator.clipboard.writeText(current);
      setCopied(true);
      toast.success("Copied to clipboard");
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Unable to copy to clipboard");
    }
  }, [value]);

  const handleClear = React.useCallback(() => {
    const previous = editorRef.current?.getValue() ?? value;
    if (!previous) return;
    if (validateTimerRef.current) clearTimeout(validateTimerRef.current);
    editorRef.current?.replaceAll("");
    setValue("");
    setValidation(EMPTY_VALIDATION);
    setCursor({ line: 1, column: 1 });
    toast("Editor cleared", {
      action: {
        label: "Undo",
        onClick: () => {
          editorRef.current?.replaceAll(previous);
          setValue(previous);
          setValidation(validateJson(previous));
          editorRef.current?.focus();
        },
      },
    });
    editorRef.current?.focus();
  }, [value]);

  const handleIndentChange = React.useCallback(
    (nextIndent: IndentOption) => {
      setIndent(nextIndent);
      const current = editorRef.current?.getValue() ?? value;
      // Only silently reformat if user already has valid multi-line JSON
      if (current.trim() && current.includes("\n")) {
        const result = formatJson(current, nextIndent);
        if (result.ok && result.output !== undefined && result.output !== current) {
          editorRef.current?.replaceAll(result.output);
          setValue(result.output);
        }
      }
    },
    [value]
  );

  // Global '?' shortcut to open keyboard shortcuts guide when not typing in an input/editor
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "?" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.closest(".cm-editor"))
      ) {
        return;
      }
      event.preventDefault();
      setShortcutsOpen((prev) => !prev);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      id="top"
      className="flex h-dvh min-h-[520px] flex-col overflow-hidden bg-background"
    >
      <Header onOpenPrivacy={() => setPrivacyOpen(true)} />

      <main className="flex min-h-0 flex-1 flex-col">
        <Toolbar
          indent={indent}
          onIndentChange={handleIndentChange}
          hasContent={hasContent}
          isMac={isMac}
          onFormat={handleFormat}
          onMinify={handleMinify}
          onClear={handleClear}
        />

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <JsonEditor
            ref={editorRef}
            isDark={isDark}
            wordWrap={wordWrap}
            validation={validation}
            onChange={handleEditorChange}
            onCursorChange={setCursor}
            onFormat={handleFormat}
            onMinify={handleMinify}
            onValidate={handleValidate}
          />

          <div
            aria-label="Editor view actions"
            className="absolute top-3 right-4 z-10 flex items-center gap-1 rounded-lg border border-border bg-chrome/90 p-1 shadow-sm backdrop-blur-sm"
          >
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  id="action-copy"
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  disabled={!hasContent}
                  className="h-7 gap-1.5 px-2 text-xs font-medium has-[>svg]:px-2"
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

            <div className="h-4 w-px bg-border" aria-hidden="true" />

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  id="action-wrap"
                  variant={wordWrap ? "secondary" : "ghost"}
                  size="icon-sm"
                  onClick={() => setWordWrap((prev) => !prev)}
                  aria-label="Toggle line wrapping"
                  aria-pressed={wordWrap}
                  className="size-7 text-muted-foreground hover:text-foreground"
                >
                  <WrapText className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                Word wrap: {wordWrap ? "On" : "Off"}
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <ErrorBanner
          validation={validation}
          onJumpToError={handleJumpToError}
        />

        <StatusBar
          validation={validation}
          stats={stats}
          cursor={cursor}
          indent={indent}
          onJumpToError={handleJumpToError}
          onValidate={handleValidate}
          onOpenShortcuts={() => setShortcutsOpen(true)}
        />
      </main>

      <ShortcutsDialog
        open={shortcutsOpen}
        onOpenChange={setShortcutsOpen}
        isMac={isMac}
      />

      <PrivacyDialog open={privacyOpen} onOpenChange={setPrivacyOpen} />
    </div>
  );
}
