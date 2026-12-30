import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import type { Extension } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";

const EDITOR_LINE_HEIGHT = "22px";

const baseLayout = {
  "&": {
    fontSize: "13.5px",
    height: "100%",
    backgroundColor: "var(--editor)",
    color: "var(--foreground)",
  },
  ".cm-content": {
    padding: "16px 0",
    caretColor: "var(--foreground)",
    lineHeight: EDITOR_LINE_HEIGHT,
  },
  ".cm-line": {
    padding: "0 20px 0 12px",
    lineHeight: EDITOR_LINE_HEIGHT,
  },
  ".cm-gutters": {
    backgroundColor: "var(--editor)",
    color: "var(--muted-foreground)",
    borderRight: "1px solid var(--border)",
    fontSize: "12px",
    lineHeight: EDITOR_LINE_HEIGHT,
  },
  ".cm-lineNumbers .cm-gutterElement": {
    padding: "0 6px 0 12px",
    fontSize: "12px",
    lineHeight: EDITOR_LINE_HEIGHT,
    minWidth: "42px",
    textAlign: "right",
    fontVariantNumeric: "tabular-nums",
    opacity: "0.75",
  },
  ".cm-foldGutter": {
    width: "18px",
  },
  ".cm-foldGutter .cm-gutterElement": {
    padding: "0",
    width: "18px",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    opacity: "0.55",
  },
  ".cm-foldGutter .cm-fold-marker": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "18px",
    height: EDITOR_LINE_HEIGHT,
    padding: "0",
    cursor: "pointer",
  },
  ".cm-foldGutter .cm-fold-marker svg": {
    display: "block",
    flexShrink: "0",
  },
  ".cm-foldGutter .cm-gutterElement:hover": {
    opacity: "1",
    color: "var(--foreground)",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "transparent",
    color: "var(--foreground)",
    fontWeight: "500",
    opacity: "1",
  },
  ".cm-lineNumbers .cm-gutterElement.cm-activeLineGutter": {
    opacity: "1",
  },
  ".cm-cursor, .cm-dropCursor": {
    borderLeftWidth: "1.5px",
    borderLeftColor: "var(--foreground)",
  },
  ".cm-lintRange-error": {
    backgroundImage: "none",
    textDecoration: "wavy underline var(--status-error)",
    textUnderlineOffset: "3px",
  },
  ".cm-gutter-lint": {
    width: "14px",
  },
  ".cm-gutter-lint .cm-gutterElement": {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  ".cm-lint-marker-error": {
    content: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "14px",
    height: EDITOR_LINE_HEIGHT,
  },
  ".cm-lint-marker-error::before": {
    content: '""',
    width: "6px",
    height: "6px",
    borderRadius: "9999px",
    backgroundColor: "var(--status-error)",
    display: "block",
  },
  ".cm-tooltip": {
    backgroundColor: "var(--popover)",
    color: "var(--popover-foreground)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.12)",
    fontFamily: "var(--font-roboto), ui-sans-serif, system-ui, sans-serif",
    fontSize: "12.5px",
  },
  ".cm-tooltip-lint": {
    padding: "0",
  },
  ".cm-diagnostic": {
    padding: "8px 12px",
  },
  ".cm-diagnostic-error": {
    borderLeft: "3px solid var(--status-error)",
  },
  ".cm-panels": {
    backgroundColor: "var(--chrome)",
    color: "var(--foreground)",
    borderColor: "var(--border)",
  },
  ".cm-panels.cm-panels-top": {
    borderBottom: "1px solid var(--border)",
  },
  ".cm-search": {
    padding: "8px 12px",
    gap: "6px",
    fontSize: "12.5px",
  },
  ".cm-search input.cm-textfield": {
    backgroundColor: "var(--editor)",
    border: "1px solid var(--input)",
    borderRadius: "6px",
    padding: "4px 8px",
    color: "var(--foreground)",
    fontSize: "12.5px",
  },
  ".cm-search button.cm-button": {
    backgroundImage: "none",
    backgroundColor: "var(--secondary)",
    border: "1px solid var(--border)",
    borderRadius: "6px",
    color: "var(--foreground)",
    padding: "3px 10px",
    fontSize: "12px",
    cursor: "pointer",
  },
  ".cm-search button.cm-button:hover": {
    backgroundColor: "var(--accent)",
  },
  ".cm-search label": {
    fontSize: "12px",
    color: "var(--muted-foreground)",
  },
  ".cm-placeholder": {
    color: "var(--muted-foreground)",
    opacity: "0.7",
    whiteSpace: "pre-wrap",
    display: "inline-block",
    maxWidth: "calc(100% - 16px)",
  },
};

const lightEditorTheme = EditorView.theme(
  {
    ...baseLayout,
    ".cm-activeLine": {
      backgroundColor: "rgba(24, 24, 27, 0.032)",
    },
    ".cm-selectionBackground, ::selection": {
      backgroundColor: "rgba(24, 24, 27, 0.12) !important",
    },
    "&.cm-focused .cm-matchingBracket": {
      backgroundColor: "rgba(24, 24, 27, 0.09)",
      outline: "1px solid rgba(24, 24, 27, 0.22)",
      borderRadius: "2px",
    },
    ".cm-nonmatchingBracket": {
      backgroundColor: "rgba(185, 28, 28, 0.14)",
      color: "#b91c1c",
    },
    ".cm-searchMatch": {
      backgroundColor: "rgba(234, 179, 8, 0.26)",
      borderRadius: "2px",
    },
    ".cm-searchMatch.cm-searchMatch-selected": {
      backgroundColor: "rgba(234, 179, 8, 0.5)",
    },
  },
  { dark: false }
);

const darkEditorTheme = EditorView.theme(
  {
    ...baseLayout,
    ".cm-activeLine": {
      backgroundColor: "rgba(255, 255, 255, 0.03)",
    },
    ".cm-selectionBackground, ::selection": {
      backgroundColor: "rgba(228, 228, 231, 0.16) !important",
    },
    "&.cm-focused .cm-matchingBracket": {
      backgroundColor: "rgba(228, 228, 231, 0.12)",
      outline: "1px solid rgba(228, 228, 231, 0.26)",
      borderRadius: "2px",
    },
    ".cm-nonmatchingBracket": {
      backgroundColor: "rgba(248, 113, 113, 0.18)",
      color: "#f87171",
    },
    ".cm-searchMatch": {
      backgroundColor: "rgba(250, 204, 21, 0.22)",
      borderRadius: "2px",
    },
    ".cm-searchMatch.cm-searchMatch-selected": {
      backgroundColor: "rgba(250, 204, 21, 0.42)",
    },
  },
  { dark: true }
);

const lightHighlightStyle = HighlightStyle.define([
  { tag: t.propertyName, color: "#1d4ed8", fontWeight: "500" }, // restrained cobalt
  { tag: t.string, color: "#166534" }, // deep readable green
  { tag: t.number, color: "#b45309" }, // warm amber
  { tag: t.bool, color: "#0f766e", fontWeight: "500" }, // crisp teal
  { tag: t.null, color: "#71717a", fontStyle: "italic" }, // neutral muted
  { tag: [t.brace, t.squareBracket, t.separator, t.punctuation], color: "#52525b" },
  { tag: t.invalid, color: "#b91c1c" },
]);

const darkHighlightStyle = HighlightStyle.define([
  { tag: t.propertyName, color: "#93c5fd", fontWeight: "500" }, // soft sky blue
  { tag: t.string, color: "#86efac" }, // soft sage green
  { tag: t.number, color: "#fcd34d" }, // warm muted amber
  { tag: t.bool, color: "#5eead4", fontWeight: "500" }, // calm teal
  { tag: t.null, color: "#9696a0", fontStyle: "italic" }, // neutral muted
  { tag: [t.brace, t.squareBracket, t.separator, t.punctuation], color: "#a1a1aa" },
  { tag: t.invalid, color: "#f87171" },
]);

export function getEditorTheme(isDark: boolean): Extension[] {
  return isDark
    ? [darkEditorTheme, syntaxHighlighting(darkHighlightStyle)]
    : [lightEditorTheme, syntaxHighlighting(lightHighlightStyle)];
}
