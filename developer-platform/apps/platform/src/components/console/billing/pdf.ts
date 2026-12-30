import { save } from "../usage/csv";

const LINE = 24;
const escaped = (text: string) => text.replace(/[\\()]/g, "\\$&");

/** A one-page PDF of plain lines. The font only has Latin letters, so its text
 * stays in English. */
export function linesToPdf(lines: readonly string[]) {
  const words = lines.map((line) => `(${escaped(line)}) Tj T*`).join("\n");
  const page = `BT /F1 12 Tf ${LINE} TL 56 780 Td\n${words}\nET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R /Lang (en) >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${page.length} >>\nstream\n${page}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const starts = objects.map((object, index) => {
    const start = pdf.length;
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return String(start).padStart(10, "0");
  });
  const table = pdf.length;
  return `${pdf}xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${starts
    .map((start) => `${start} 00000 n \n`)
    .join(
      "",
    )}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${table}\n%%EOF\n`;
}

/** The file says that it is a sample, so nobody takes it for a real receipt. */
export const downloadReceipt = (name: string, rows: readonly string[]) =>
  save(
    name,
    new Blob(
      [
        linesToPdf([
          "SAMPLE from a design concept. Not a real receipt, and nothing was paid.",
          "",
          ...rows,
        ]),
      ],
      { type: "application/pdf" },
    ),
  );
