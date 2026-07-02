const formulaPrefix = /^[=+\-@]/;

function safeCell(value: unknown) {
  const text = String(value ?? '');
  const protectedText = formulaPrefix.test(text) ? `'${text}` : text;
  return `"${protectedText.replace(/"/g, '""')}"`;
}

export function createCSV(
  rows: Array<Record<string, unknown>>,
  fields: string[],
) {
  const header = fields.map(safeCell).join(',');
  const body = rows.map((row) => fields.map((field) => safeCell(row[field])).join(','));
  return [header, ...body].join('\r\n');
}
