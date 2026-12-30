export type IndentOption = "2" | "4" | "tab";

export type ValidationStatus = "empty" | "valid" | "invalid" | "skipped";

export interface ValidationResult {
  status: ValidationStatus;
  valid: boolean;
  error?: string;
  hint?: string;
  line?: number;
  column?: number;
  offset?: number;
  rootType?: string;
}

export interface TransformResult {
  ok: boolean;
  output?: string;
  error?: ValidationResult;
}

export interface DocumentStats {
  bytes: number;
  formattedBytes: string;
  lines: number;
  characters: number;
}

/** Thresholds for adaptive validation responsiveness on large documents. */
export const LARGE_DOC_DEBOUNCE_THRESHOLD = 100_000; // 100 KB chars
export const SKIP_LIVE_VALIDATION_THRESHOLD = 2_000_000; // 2 MB chars

const utf8Encoder = new TextEncoder();

export function getIndentValue(option: IndentOption): number | string {
  switch (option) {
    case "4":
      return 4;
    case "tab":
      return "\t";
    case "2":
    default:
      return 2;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getDocumentStats(input: string): DocumentStats {
  const characters = input.length;
  const bytes = characters === 0 ? 0 : utf8Encoder.encode(input).byteLength;
  let lines = 1;
  for (let i = 0; i < characters; i++) {
    if (input.charCodeAt(i) === 10) lines++;
  }
  return {
    bytes,
    formattedBytes: formatBytes(bytes),
    lines: characters === 0 ? 0 : lines,
    characters,
  };
}

export function offsetToLineColumn(
  input: string,
  offset: number
): { line: number; column: number } {
  const safeOffset = Math.max(0, Math.min(offset, input.length));
  let line = 1;
  let lineStart = 0;
  for (let i = 0; i < safeOffset; i++) {
    if (input.charCodeAt(i) === 10) {
      line++;
      lineStart = i + 1;
    }
  }
  return { line, column: safeOffset - lineStart + 1 };
}

export function lineColumnToOffset(
  input: string,
  line: number,
  column: number
): number {
  const targetLine = Math.max(1, line);
  let currentLine = 1;
  let i = 0;
  while (i < input.length && currentLine < targetLine) {
    if (input.charCodeAt(i) === 10) {
      currentLine++;
    }
    i++;
  }
  return Math.max(0, Math.min(i + Math.max(0, column - 1), input.length));
}

function getRootType(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return `array (${value.length})`;
  if (typeof value === "object") return `object (${Object.keys(value).length})`;
  return typeof value;
}

function detectCommonHint(input: string, offset: number, message: string): string | undefined {
  const lower = message.toLowerCase();
  const around = input.slice(Math.max(0, offset - 20), Math.min(input.length, offset + 20));
  const atEof = offset >= input.trimEnd().length;

  if (
    lower.includes("unexpected end of json input") ||
    lower.includes("end of data") ||
    (atEof && (lower.includes("expected ','") || lower.includes("expected ':'") || lower.includes("unterminated")))
  ) {
    return "Check for a missing closing brace '}', bracket ']', or quotation mark '\"'.";
  }

  // Trailing comma check: comma followed only by whitespace and } or ]
  const before = input.slice(Math.max(0, offset - 16), offset + 2);
  if (/,\s*[}\]]/.test(before) || /,\s*[}\]]/.test(around)) {
    return "Trailing commas are not allowed in JSON. Remove the comma before '}' or ']'.";
  }

  // Single quotes check
  if (around.includes("'") && (lower.includes("property name") || lower.includes("unexpected token") || lower.includes("expected"))) {
    return "JSON requires double quotes (\") for keys and string values, not single quotes (').";
  }

  // Comments check
  if (around.includes("//") || around.includes("/*")) {
    return "Comments (// or /* */) are not supported in standard JSON.";
  }

  // Unquoted property key
  if (lower.includes("expected property name") || lower.includes("double-quoted property name")) {
    return "Object keys must be wrapped in double quotes, e.g. \"key\": \"value\".";
  }

  // Missing comma between entries
  if (lower.includes("expected ','")) {
    return "Separate object properties and array items with a comma ','.";
  }

  // Bad escaped character
  if (lower.includes("bad escaped character") || lower.includes("escape")) {
    return "Escape backslashes as '\\\\' and double quotes inside strings as '\\\"'.";
  }

  return undefined;
}

function locateFromV8Snippet(input: string, raw: string): number | null {
  // Modern V8 format: Unexpected token ']', ..."b": [1, 2,]\n}" is not valid JSON
  const snippetMatch = raw.match(
    /Unexpected token\s+'([^']+)',\s*(?:\.\.\.)?"([\s\S]+)"(?:\.\.\.)?\s+is not valid JSON/i
  );
  if (!snippetMatch) return null;

  const token = snippetMatch[1];
  const snippet = snippetMatch[2];

  const idx = input.indexOf(snippet);
  if (idx === -1) return null;

  // Prefer the exact position of the unexpected token after a comma if present
  const trailingMatch = snippet.match(/,\s*([}\]])/);
  if (trailingMatch && trailingMatch.index !== undefined && trailingMatch[1] === token) {
    return idx + trailingMatch.index + trailingMatch[0].indexOf(token);
  }

  const tokenIdx = snippet.indexOf(token);
  if (tokenIdx !== -1) return idx + tokenIdx;
  return idx;
}

function parseNativeError(
  input: string,
  err: unknown
): { error: string; line: number; column: number; offset: number; hint?: string } {
  const raw = err instanceof Error ? err.message : "Invalid JSON syntax.";

  // V8 modern format: "... (line 3 column 5)"
  const lineColMatch = raw.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  // V8 older format: "... at position 42"
  const posMatch = raw.match(/position\s+(\d+)/i);

  let offset: number;
  let line: number;
  let column: number;

  if (lineColMatch) {
    line = Number.parseInt(lineColMatch[1], 10);
    column = Number.parseInt(lineColMatch[2], 10);
    offset = lineColumnToOffset(input, line, column);
  } else if (posMatch) {
    offset = Math.min(Number.parseInt(posMatch[1], 10), input.length);
    const coords = offsetToLineColumn(input, offset);
    line = coords.line;
    column = coords.column;
  } else {
    const snippetOffset = locateFromV8Snippet(input, raw);
    if (snippetOffset !== null) {
      offset = snippetOffset;
    } else {
      offset = input.length;
    }
    const coords = offsetToLineColumn(input, offset);
    line = coords.line;
    column = coords.column;
  }

  // Clean trailing engine metadata from message so it reads nicely
  const cleaned = raw
    .replace(/\s+in JSON at position \d+(\s*\(line \d+ column \d+\))?/i, "")
    .replace(/\s+at line \d+ column \d+.*$/i, "")
    .replace(/,\s*(?:\.\.\.)?".*"\s+is not valid JSON$/i, "")
    .replace(/^JSON\.parse:\s*/i, "")
    .trim();

  const error = cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : "Invalid JSON syntax.";
  const hint = detectCommonHint(input, offset, raw);

  return { error, line, column, offset, hint };
}

export function validateJson(input: string): ValidationResult {
  if (!input.trim()) {
    return { status: "empty", valid: false };
  }

  try {
    const parsed: unknown = JSON.parse(input);
    return {
      status: "valid",
      valid: true,
      rootType: getRootType(parsed),
    };
  } catch (err) {
    const details = parseNativeError(input, err);
    return {
      status: "invalid",
      valid: false,
      ...details,
    };
  }
}

export function formatJson(
  input: string,
  indent: IndentOption = "2"
): TransformResult {
  if (!input.trim()) {
    return { ok: false, error: { status: "empty", valid: false } };
  }

  try {
    const parsed: unknown = JSON.parse(input);
    const output = JSON.stringify(parsed, null, getIndentValue(indent));
    return { ok: true, output };
  } catch (err) {
    return {
      ok: false,
      error: {
        status: "invalid",
        valid: false,
        ...parseNativeError(input, err),
      },
    };
  }
}

export function minifyJson(input: string): TransformResult {
  if (!input.trim()) {
    return { ok: false, error: { status: "empty", valid: false } };
  }

  try {
    const parsed: unknown = JSON.parse(input);
    const output = JSON.stringify(parsed);
    return { ok: true, output };
  } catch (err) {
    return {
      ok: false,
      error: {
        status: "invalid",
        valid: false,
        ...parseNativeError(input, err),
      },
    };
  }
}

export function getValidationDebounceMs(length: number): number | null {
  if (length > SKIP_LIVE_VALIDATION_THRESHOLD) return null;
  if (length > LARGE_DOC_DEBOUNCE_THRESHOLD) return 550;
  return 200;
}
