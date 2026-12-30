"use client";

import * as React from "react";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import { json } from "@codemirror/lang-json";
import {
  bracketMatching,
  foldGutter,
  foldKeymap,
  indentOnInput,
} from "@codemirror/language";
import { lintGutter, setDiagnostics, type Diagnostic } from "@codemirror/lint";
import { highlightSelectionMatches, search, searchKeymap } from "@codemirror/search";
import { Compartment, EditorState } from "@codemirror/state";
import {
  drawSelection,
  dropCursor,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
  placeholder as placeholderExt,
} from "@codemirror/view";
import { getEditorTheme } from "@/lib/editor-theme";
import type { ValidationResult } from "@/lib/json-utils";

export interface JsonEditorHandle {
  focus: () => void;
  getValue: () => string;
  replaceAll: (nextValue: string) => void;
  jumpToOffset: (offset: number) => void;
}

interface JsonEditorProps {
  initialValue?: string;
  isDark: boolean;
  wordWrap: boolean;
  validation: ValidationResult;
  onChange: (value: string) => void;
  onCursorChange: (cursor: { line: number; column: number }) => void;
  onFormat: () => void;
  onMinify: () => void;
  onValidate: () => void;
}

const PLACEHOLDER_TEXT = "Paste or type JSON here...";

function createFoldMarker(open: boolean): HTMLElement {
  const span = document.createElement("span");
  span.className = "cm-fold-marker";
  span.setAttribute("aria-hidden", "true");
  span.title = open ? "Fold line" : "Unfold line";
  span.innerHTML = open
    ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`
    : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
  return span;
}

export const JsonEditor = React.forwardRef<JsonEditorHandle, JsonEditorProps>(
  function JsonEditor(
    {
      initialValue = "",
      isDark,
      wordWrap,
      validation,
      onChange,
      onCursorChange,
      onFormat,
      onMinify,
      onValidate,
    },
    ref
  ) {
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const viewRef = React.useRef<EditorView | null>(null);
    const themeCompartmentRef = React.useRef(new Compartment());
    const wrapCompartmentRef = React.useRef(new Compartment());

    // Keep latest callbacks in refs so CodeMirror extensions never need rebuilding
    const callbacksRef = React.useRef({
      onChange,
      onCursorChange,
      onFormat,
      onMinify,
      onValidate,
    });
    React.useEffect(() => {
      callbacksRef.current = {
        onChange,
        onCursorChange,
        onFormat,
        onMinify,
        onValidate,
      };
    });

    React.useImperativeHandle(ref, () => ({
      focus: () => {
        viewRef.current?.contentDOM.focus({ preventScroll: true });
      },
      getValue: () => viewRef.current?.state.doc.toString() ?? "",
      replaceAll: (nextValue: string) => {
        const view = viewRef.current;
        if (!view) return;
        const current = view.state.doc.toString();
        if (current === nextValue) return;
        view.dispatch({
          changes: { from: 0, to: current.length, insert: nextValue },
          selection: { anchor: 0 },
        });
        view.scrollDOM.scrollTo({ top: 0, left: 0 });
      },
      jumpToOffset: (offset: number) => {
        const view = viewRef.current;
        if (!view) return;
        const pos = Math.max(0, Math.min(offset, view.state.doc.length));
        view.dispatch({
          selection: { anchor: pos },
          effects: EditorView.scrollIntoView(pos, { y: "center" }),
        });
        view.contentDOM.focus({ preventScroll: true });
      },
    }));

    // Mount CodeMirror once
    React.useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      let lastLine = 1;
      let lastCol = 1;

      const shortcutKeymap = keymap.of([
        {
          key: "Mod-Shift-f",
          run: () => {
            callbacksRef.current.onFormat();
            return true;
          },
        },
        {
          key: "Mod-Enter",
          run: () => {
            callbacksRef.current.onFormat();
            return true;
          },
        },
        {
          key: "Mod-Shift-m",
          run: () => {
            callbacksRef.current.onMinify();
            return true;
          },
        },
        {
          key: "Mod-Alt-v",
          run: () => {
            callbacksRef.current.onValidate();
            return true;
          },
        },
      ]);

      const state = EditorState.create({
        doc: initialValue,
        extensions: [
          lineNumbers(),
          highlightActiveLineGutter(),
          highlightActiveLine(),
          foldGutter({ markerDOM: createFoldMarker }),
          lintGutter(),
          history(),
          drawSelection(),
          dropCursor(),
          indentOnInput(),
          bracketMatching(),
          highlightSelectionMatches(),
          search({ top: true }),
          json(),
          placeholderExt(PLACEHOLDER_TEXT),
          shortcutKeymap,
          keymap.of([
            ...searchKeymap,
            ...foldKeymap,
            ...historyKeymap,
            indentWithTab,
            ...defaultKeymap,
          ]),
          themeCompartmentRef.current.of(getEditorTheme(isDark)),
          wrapCompartmentRef.current.of(wordWrap ? EditorView.lineWrapping : []),
          EditorView.contentAttributes.of({
            "aria-label": "JSON code editor",
            spellcheck: "false",
            autocapitalize: "off",
            autocomplete: "off",
            autocorrect: "off",
          }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              callbacksRef.current.onChange(update.state.doc.toString());
            }
            if (update.selectionSet || update.docChanged) {
              const head = update.state.selection.main.head;
              const line = update.state.doc.lineAt(head);
              const nextLine = line.number;
              const nextCol = head - line.from + 1;
              if (nextLine !== lastLine || nextCol !== lastCol) {
                lastLine = nextLine;
                lastCol = nextCol;
                callbacksRef.current.onCursorChange({
                  line: nextLine,
                  column: nextCol,
                });
              }
            }
          }),
        ],
      });

      const view = new EditorView({
        state,
        parent: container,
      });
      viewRef.current = view;

      return () => {
        view.destroy();
        viewRef.current = null;
      };
      // Intentional mount-once effect; dynamic updates flow through compartments.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Reconfigure theme seamlessly
    React.useEffect(() => {
      const view = viewRef.current;
      if (!view) return;
      view.dispatch({
        effects: themeCompartmentRef.current.reconfigure(getEditorTheme(isDark)),
      });
    }, [isDark]);

    // Reconfigure word wrap seamlessly
    React.useEffect(() => {
      const view = viewRef.current;
      if (!view) return;
      view.dispatch({
        effects: wrapCompartmentRef.current.reconfigure(
          wordWrap ? EditorView.lineWrapping : []
        ),
      });
    }, [wordWrap]);

    // Sync inline syntax diagnostics from validation engine
    React.useEffect(() => {
      const view = viewRef.current;
      if (!view) return;

      const docLength = view.state.doc.length;
      const diagnostics: Diagnostic[] = [];

      if (validation.status === "invalid" && validation.error && docLength > 0) {
        const rawOffset = validation.offset ?? docLength;
        const from = Math.max(0, Math.min(rawOffset, docLength - 1));
        const to = Math.min(docLength, from + 1);
        const msg = validation.hint
          ? `${validation.error}\n${validation.hint}`
          : validation.error;
        diagnostics.push({
          from,
          to,
          severity: "error",
          message: msg,
        });
      }

      view.dispatch(setDiagnostics(view.state, diagnostics));
    }, [validation]);

    return (
      <div
        ref={containerRef}
        id="json-editor-container"
        className="h-full w-full min-h-0 bg-editor"
      />
    );
  }
);
