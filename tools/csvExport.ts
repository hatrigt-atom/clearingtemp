/** Turn rows of a table into CSV text for download. */
export function toCsv(headers: string[], rows: string[][]): string {
  const lines: string[] = [];
  lines.push(headers.join(","));
  for (let i = 1; i < rows.length; i++) {
    lines.push(rows[i].map((cell) => (cell.includes(",") ? `"${cell}"` : cell)).join(","));
  }
  return lines.join("\n");
}

export function downloadCsv(name: string, csv: string): void {
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
}
