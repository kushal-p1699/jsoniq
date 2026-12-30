import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatBytes,
  formatJson,
  getDocumentStats,
  getValidationDebounceMs,
  lineColumnToOffset,
  minifyJson,
  offsetToLineColumn,
  validateJson,
} from "./json-utils.ts";

describe("json-utils", () => {
  it("reports empty status for blank or whitespace input", () => {
    assert.deepEqual(validateJson(""), { status: "empty", valid: false });
    assert.deepEqual(validateJson("   \n\t  "), { status: "empty", valid: false });
  });

  it("validates valid JSON objects, arrays, and primitives", () => {
    const obj = validateJson('{"a": 1, "b": true}');
    assert.equal(obj.status, "valid");
    assert.equal(obj.valid, true);
    assert.equal(obj.rootType, "object (2)");

    const arr = validateJson("[1, 2, 3]");
    assert.equal(arr.valid, true);
    assert.equal(arr.rootType, "array (3)");

    assert.equal(validateJson("null").rootType, "null");
    assert.equal(validateJson('"hello"').rootType, "string");
  });

  it("formats valid JSON with 2 spaces, 4 spaces, and tabs", () => {
    const input = '{"a":1,"b":[2,3]}';
    assert.equal(
      formatJson(input, "2").output,
      '{\n  "a": 1,\n  "b": [\n    2,\n    3\n  ]\n}'
    );
    assert.equal(
      formatJson(input, "4").output,
      '{\n    "a": 1,\n    "b": [\n        2,\n        3\n    ]\n}'
    );
    assert.equal(
      formatJson(input, "tab").output,
      '{\n\t"a": 1,\n\t"b": [\n\t\t2,\n\t\t3\n\t]\n}'
    );
  });

  it("minifies formatted JSON accurately", () => {
    const input = '{\n  "name": "JSONiq",\n  "unicode": "café ☕",\n  "ok": true\n}';
    const res = minifyJson(input);
    assert.equal(res.ok, true);
    assert.equal(res.output, '{"name":"JSONiq","unicode":"café ☕","ok":true}');
  });

  it("reports accurate line/column positions for syntax errors", () => {
    const input = '{\n  "a": 1,\n  "b": [1, 2,]\n}';
    const res = validateJson(input);
    assert.equal(res.status, "invalid");
    assert.equal(res.valid, false);
    assert.equal(res.line, 3);
    assert.ok(res.column && res.column >= 1);
    assert.ok(res.offset !== undefined && res.offset >= 0);
    assert.ok(res.hint?.toLowerCase().includes("trailing comma"));
  });

  it("detects common hints for single quotes and unexpected EOF", () => {
    const single = validateJson("{'a': 1}");
    assert.equal(single.status, "invalid");
    assert.ok(single.hint?.toLowerCase().includes("double quotes"));

    const eof = validateJson('{"a": [1, 2');
    assert.equal(eof.status, "invalid");
    assert.ok(eof.hint?.toLowerCase().includes("closing"));
  });

  it("converts offsets and line/column pairs symmetrically", () => {
    const text = "line1\nline2\nline3";
    assert.deepEqual(offsetToLineColumn(text, 0), { line: 1, column: 1 });
    assert.deepEqual(offsetToLineColumn(text, 6), { line: 2, column: 1 });
    assert.deepEqual(offsetToLineColumn(text, 14), { line: 3, column: 3 });

    assert.equal(lineColumnToOffset(text, 1, 1), 0);
    assert.equal(lineColumnToOffset(text, 2, 1), 6);
    assert.equal(lineColumnToOffset(text, 3, 3), 14);
  });

  it("computes accurate UTF-8 byte sizes and line counts", () => {
    assert.equal(formatBytes(0), "0 B");
    assert.equal(formatBytes(512), "512 B");
    assert.equal(formatBytes(2048), "2.0 KB");
    assert.equal(formatBytes(2 * 1024 * 1024), "2.00 MB");

    const stats = getDocumentStats("a\nb\nc");
    assert.equal(stats.lines, 3);
    assert.equal(stats.characters, 5);
    assert.equal(stats.bytes, 5);

    const unicodeStats = getDocumentStats("é");
    assert.equal(unicodeStats.characters, 1);
    assert.equal(unicodeStats.bytes, 2);
  });

  it("adapts validation debounce for large inputs", () => {
    assert.equal(getValidationDebounceMs(1_000), 200);
    assert.equal(getValidationDebounceMs(250_000), 550);
    assert.equal(getValidationDebounceMs(3_000_000), null);
  });
});
