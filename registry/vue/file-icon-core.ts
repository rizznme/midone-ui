// Written by npm run sync from registry/core/file-icon.ts: change it there.
// What a file name says about the file: its kind (the tag's color) and the extension the
// tag shows.
export type FileKind = "pdf" | "doc" | "sheet" | "slide" | "archive" | "file";

const KINDS: Record<string, FileKind> = {
  pdf: "pdf",
  doc: "doc", docx: "doc", txt: "doc", md: "doc", rtf: "doc", odt: "doc", pages: "doc",
  xls: "sheet", xlsx: "sheet", csv: "sheet", ods: "sheet", numbers: "sheet",
  ppt: "slide", pptx: "slide", key: "slide", odp: "slide",
  zip: "archive", rar: "archive", "7z": "archive", gz: "archive", tar: "archive",
};

/** "report.pdf" gives { kind: "pdf", ext: "PDF" }; a name without an extension, "file" and "". */
export function fileInfo(name = ""): { kind: FileKind; ext: string } {
  const dot = name.lastIndexOf(".");
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase() : "";
  return { kind: KINDS[ext] ?? "file", ext: ext.slice(0, 4).toUpperCase() };
}
