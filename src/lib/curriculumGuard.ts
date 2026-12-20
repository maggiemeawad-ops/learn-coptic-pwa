export interface UnicodeAuditResult {
  ok: boolean;
  suspiciousChars: { char: string; codePoint: string }[];
}

// Flags ASCII Latin letters inside Coptic fields (excluding spaces, slashes, commas, punctuation).
export function auditCopticUnicode(text: string): UnicodeAuditResult {
  const suspiciousChars: { char: string; codePoint: string }[] = [];

  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (cp === undefined) continue;
    const isAsciiLetter = (cp >= 0x41 && cp <= 0x5a) || (cp >= 0x61 && cp <= 0x7a);
    if (isAsciiLetter) {
      suspiciousChars.push({
        char: ch,
        codePoint: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
      });
    }
  }

  return {
    ok: suspiciousChars.length === 0,
    suspiciousChars,
  };
}

export function assertCleanCopticRows<T extends { id: string; coptic: string }>(rows: T[]): T[] {
  for (const row of rows) {
    const audit = auditCopticUnicode(row.coptic);
    if (!audit.ok) {
      console.warn(`[curriculumGuard] Row "${row.id}" has ASCII letters:`, audit.suspiciousChars);
    }
  }
  return rows;
}