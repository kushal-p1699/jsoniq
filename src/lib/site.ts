const fallbackSiteUrl = "https://jsoniq.vercel.app";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || fallbackSiteUrl
).replace(/\/+$/, "");

export const SITE_NAME = "JSONiq";
export const SITE_TITLE =
  "JSONiq — Free Online JSON Formatter, Validator & Minifier";
export const SITE_DESCRIPTION =
  "Format, validate, beautify, and minify JSON instantly in your browser. Fast, minimal, distraction-free, and 100% private — your JSON never leaves your device.";
export const GITHUB_REPO_URL = "https://github.com/kushal-p1699/jsoniq";

export const SITE_KEYWORDS = [
  "JSON formatter",
  "JSON validator",
  "JSON minifier",
  "JSON beautifier",
  "online JSON editor",
  "format JSON online",
  "validate JSON syntax",
  "private JSON formatter",
  "browser JSON tool",
  "pretty print JSON",
  "JSONiq",
];

export const FAQ_ITEMS = [
  {
    question: "Is my JSON data sent to a server?",
    answer:
      "No. All formatting, validation, and minification happen entirely in your browser using native JavaScript JSON APIs. JSONiq never uploads your JSON, never logs it, and never stores it in cookies or localStorage.",
  },
  {
    question: "What does JSONiq do?",
    answer:
      "JSONiq is a lightweight, browser-based JSON workbench for formatting (beautifying with 2 spaces, 4 spaces, or tabs), validating with exact line and column error reporting, minifying to a single line, and copying clean JSON.",
  },
  {
    question: "Does JSONiq work with large JSON files?",
    answer:
      "Yes. JSONiq uses CodeMirror 6 with virtualized rendering so only visible lines are mounted in the DOM, along with adaptive validation debouncing to keep editing responsive on large payloads.",
  },
  {
    question: "Why does my JSON show a syntax error?",
    answer:
      "Common causes include trailing commas after the last item in an object or array, single quotes instead of double quotes, unquoted property keys, or comments. JSONiq highlights the offending position and offers one-click jumping to the error.",
  },
  {
    question: "What keyboard shortcuts are supported?",
    answer:
      "Press Ctrl/Cmd + Shift + F (or Ctrl/Cmd + Enter) to format, Ctrl/Cmd + Shift + M to minify, Ctrl/Cmd + Alt + V to validate, Ctrl/Cmd + F to search and replace inside the editor, and Ctrl/Cmd + Z to undo.",
  },
  {
    question: "Is JSONiq free to use without an account?",
    answer:
      "Yes. JSONiq is completely free with no sign-up, no tracking of document content, and no usage limits. Open it and start working immediately.",
  },
] as const;
