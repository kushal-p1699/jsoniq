export interface ShortcutItem {
  id: string;
  label: string;
  description: string;
  mac: string[];
  other: string[];
}

export const SHORTCUTS: ShortcutItem[] = [
  {
    id: "format",
    label: "Format / Beautify",
    description: "Pretty-print JSON using the selected indentation.",
    mac: ["⌘", "⇧", "F"],
    other: ["Ctrl", "Shift", "F"],
  },
  {
    id: "format-alt",
    label: "Quick Format",
    description: "Alternate shortcut to format from anywhere in the editor.",
    mac: ["⌘", "↵"],
    other: ["Ctrl", "Enter"],
  },
  {
    id: "minify",
    label: "Minify",
    description: "Compress JSON onto a single line without whitespace.",
    mac: ["⌘", "⇧", "M"],
    other: ["Ctrl", "Shift", "M"],
  },
  {
    id: "validate",
    label: "Validate",
    description: "Run an immediate syntax check and highlight errors.",
    mac: ["⌘", "⌥", "V"],
    other: ["Ctrl", "Alt", "V"],
  },
  {
    id: "search",
    label: "Find & Replace",
    description: "Search inside the JSON document.",
    mac: ["⌘", "F"],
    other: ["Ctrl", "F"],
  },
  {
    id: "undo",
    label: "Undo / Redo",
    description: "Step backward or forward through edit history.",
    mac: ["⌘", "Z"],
    other: ["Ctrl", "Z"],
  },
  {
    id: "help",
    label: "Keyboard Shortcuts",
    description: "Open this reference dialog (when outside the editor).",
    mac: ["?"],
    other: ["?"],
  },
];

export function formatShortcutHint(
  keys: { mac: string[]; other: string[] },
  isMac: boolean
): string {
  const list = isMac ? keys.mac : keys.other;
  return isMac ? list.join("") : list.join("+");
}

export function detectIsMac(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
}
