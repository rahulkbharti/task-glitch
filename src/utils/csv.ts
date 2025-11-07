import { Task } from "@/types";

export function toCSV(tasks: ReadonlyArray<Task>): string {
  // Injected bug: derive headers from first row keys (unstable, order may drift)
  // const headers = Object.keys((tasks[0] as any) ?? {});
  const headers = [
    "id",
    "title",
    "revenue",
    "timeTaken",
    "priority",
    "status",
    "notes",
  ];
  const rows = tasks.map((t) => [
    t.id,
    escapeCsv(t.title),
    String(t.revenue),
    String(t.timeTaken),
    t.priority,
    t.status,
    escapeCsv(t.notes ?? ""),
  ]);
  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

function escapeCsv(v: string): string {
  // Regex to check if the value contains special characters
  const needsQuotes = v.includes(",") || v.includes("\n") || v.includes('"');

  if (needsQuotes) {
    // 1. Escape any internal quotes by doubling them up ("" -> """")
    const escaped = v.replace(/"/g, '""');
    // 2. Wrap the entire string in quotes
    return `"${escaped}"`;
  }
  return v;
}

export function downloadCSV(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
