export interface ParsedStimulusTable {
  caption?: string;
  introText?: string;
  footerQuote?: string;
  headers: string[];
  rows: string[][];
}

function stripBulletPrefix(line: string): string {
  return line.replace(/^[•\-*]\s*/, '').trim();
}

function splitTopLevelColon(line: string): [string, string] | null {
  const match = line.match(/^([^:]{1,42}):\s*(.+)$/);
  if (!match) return null;
  return [match[1].trim(), match[2].trim()];
}

function inferMatrixHeaders(caption: string, colCount: number, hasChecks: boolean): string[] {
  const lower = caption.toLowerCase();
  const firstCol = lower.includes('camp') || lower.includes('option')
    ? 'Option'
    : lower.includes('chore') || lower.includes('weekend') || lower.includes('preference')
    ? 'Person'
    : lower.includes('room')
    ? 'Room'
    : 'Item';

  const restCount = Math.max(1, colCount - 1);

  if (lower.includes('camp') && restCount === 3) {
    return [firstCol, 'Category', 'Equipment', 'Note'];
  }

  if (lower.includes('chore')) {
    return [
      firstCol,
      ...Array.from({ length: restCount }, (_, i) => `Chore ${i + 1}`),
    ];
  }

  if (hasChecks || lower.includes('preference') || lower.includes('weekend')) {
    return [
      firstCol,
      ...Array.from({ length: restCount }, (_, i) => `Activity / Choice ${i + 1}`),
    ];
  }

  return [
    firstCol,
    ...Array.from({ length: restCount }, (_, i) => `Detail ${i + 1}`),
  ];
}

function inferTwoColHeaders(caption: string, introText: string, rows: string[][]): string[] {
  const ctx = `${caption} ${introText}`.toLowerCase();

  if (ctx.includes('survey')) return ['Activity / Option', 'Students'];
  if (ctx.includes('memo') || ctx.includes('phone')) return ['Field', 'Information'];
  if (ctx.includes('hall of fame') || ctx.includes('scientist')) return ['Scientist', 'Achievement'];
  if (ctx.includes('habit')) return ['Student', 'Daily Habit'];
  if (ctx.includes('friend')) return ['Person', 'Traits & Notes'];
  if (ctx.includes('tip') || ctx.includes('safety')) return ['#', 'Tip'];
  if (ctx.includes('sport') || ctx.includes('picking')) return ['#', 'Preference'];
  if (ctx.includes('alert') || ctx.includes('flood')) return ['#', 'Instruction'];

  const allValuesLookNumeric = rows.length > 0 && rows.every((r) => /\d+\s*(student|%|tl|usd|\$|dk|min)?/i.test(r[1] || ''));
  if (allValuesLookNumeric) return ['Category', 'Value'];

  return ['Item', 'Details'];
}

export function parseStructuredPassage(raw: string): ParsedStimulusTable | null {
  if (!raw || !raw.includes('\n')) return null;

  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return null;

  // Special case: pipe-separated event card line with emojis (e.g., "Davet Kartı — ...")
  const pipeDetailLineIdx = lines.findIndex(
    (line) => line.includes('|') && /[📅🕒📍]/.test(line)
  );
  if (pipeDetailLineIdx !== -1) {
    const titleLine = pipeDetailLineIdx > 0 ? lines[0] : undefined;
    const parts = lines[pipeDetailLineIdx]
      .split('|')
      .map((p) => p.trim())
      .filter(Boolean);
    const quoteLines = lines.slice(pipeDetailLineIdx + 1).join(' ').trim();
    const rows = parts.map((part) => {
      const cleaned = part.replace(/^[📅🕒📍]\s*/, '').trim();
      if (part.includes('📅')) return ['Date', cleaned];
      if (part.includes('🕒')) return ['Time', cleaned];
      if (part.includes('📍')) return ['Place', cleaned];
      return ['Info', cleaned];
    });
    return {
      caption: titleLine,
      footerQuote: quoteLines || undefined,
      headers: ['Detail', 'Information'],
      rows,
    };
  }

  let caption: string | undefined;
  let introText: string | undefined;
  let dataLines = lines;

  // Detect caption / intro line before bullets or numbered steps
  const firstIsItem =
    /^[•\-*]\s*/.test(lines[0]) ||
    /^(?:\d+\.|[IVXLCDM]+\.)\s+/.test(lines[0]);

  if (!firstIsItem && lines.length >= 2) {
    if (lines[0].endsWith(':')) {
      caption = lines[0].slice(0, -1).trim();
    } else {
      introText = lines[0];
    }
    dataLines = lines.slice(1);
  }

  if (dataLines.length < 2) return null;

  const isBulleted = dataLines.every((l) => /^[•\-*]\s+/.test(l));
  const isNumbered = dataLines.every((l) => /^\d+\.\s+/.test(l));
  const isRoman = dataLines.every((l) => /^[IVXLCDM]+\.\s+/.test(l));
  const hasArrows = dataLines.every((l) => l.includes('→'));
  const hasPipes = dataLines.every((l) => l.includes('|'));

  if (!isBulleted && !isNumbered && !isRoman && !hasArrows && !hasPipes) {
    return null;
  }

  const normalizedItems = dataLines.map((line) => stripBulletPrefix(line));

  // Case 1: Pipe-separated matrix (e.g. "Ali: Jazz (✓) | Rock (✗) | Trekking (✓)")
  if (hasPipes) {
    const rawRows = normalizedItems.map((item) => {
      const colonSplit = splitTopLevelColon(item);
      if (colonSplit) {
        const [label, rest] = colonSplit;
        const cols = rest.split('|').map((c) => c.trim()).filter(Boolean);
        return [label, ...cols];
      }
      return item.split('|').map((c) => c.trim()).filter(Boolean);
    });
    const maxCols = Math.max(...rawRows.map((r) => r.length));
    const paddedRows = rawRows.map((r) => [
      ...r,
      ...Array.from({ length: Math.max(0, maxCols - r.length) }, () => '—'),
    ]);
    const hasChecks = raw.includes('✓') || raw.includes('✗') || raw.includes('×');
    return {
      caption,
      introText,
      headers: inferMatrixHeaders(caption || '', maxCols, hasChecks),
      rows: paddedRows,
    };
  }

  // Case 2: Arrow-separated match/cause-effect rows (e.g. "1. Deforestation → Landslides")
  if (hasArrows) {
    const numberedArrows = normalizedItems.every((item) => /^\d+\.\s+/.test(item));
    if (numberedArrows) {
      const rows = normalizedItems.map((item) => {
        const numMatch = item.match(/^(\d+)\.\s*(.+)$/);
        const num = numMatch ? numMatch[1] : '';
        const body = numMatch ? numMatch[2] : item;
        const [left, ...rest] = body.split('→').map((s) => s.trim());
        return [num, left, rest.join(' → ')];
      });
      const isCauseEffect = (caption || '').toLowerCase().includes('cause');
      return {
        caption,
        introText,
        headers: isCauseEffect ? ['#', 'Cause', 'Effect'] : ['#', 'Item', 'Match'],
        rows,
      };
    }

    const rows = normalizedItems.map((item) => {
      const [left, ...rest] = item.split('→').map((s) => s.trim());
      return [left, rest.join(' → ')];
    });
    return {
      caption,
      introText,
      headers: inferTwoColHeaders(caption || '', introText || '', rows),
      rows,
    };
  }

  // Case 3: Numbered or Roman-numeral steps (e.g. recipes or ordered lists)
  if (isRoman || isNumbered) {
    const rows = normalizedItems.map((item) => {
      const match = item.match(/^(\d+|[IVXLCDM]+)\.\s*(.+)$/);
      return match ? [match[1], match[2].trim()] : ['', item];
    });
    const isRecipe = /pizza|omelette|make|cook|recipe/i.test(caption || '');
    return {
      caption,
      introText,
      headers: isRecipe ? ['Step', 'Instruction'] : ['#', 'Details'],
      rows,
    };
  }

  // Case 4: Bulleted "Key: Value — Impact" (3 columns)
  const colonParsed = normalizedItems.map((item) => splitTopLevelColon(item));
  if (colonParsed.every((p) => p !== null)) {
    const pairs = colonParsed as [string, string][];
    const allHaveEmDash = pairs.every(([, val]) => /\s+—\s+/.test(val));
    if (allHaveEmDash) {
      const rows = pairs.map(([key, val]) => {
        const [first, ...rest] = val.split(/\s+—\s+/).map((s) => s.trim());
        return [key, first, rest.join(' — ')];
      });
      const isMuseum = /room|museum|invent/i.test(caption || '');
      return {
        caption,
        introText,
        headers: isMuseum ? ['Room / Year', 'Invention / Discovery', 'Impact'] : ['Item', 'Title', 'Description'],
        rows,
      };
    }

    // Standard 2-column Key : Value table
    return {
      caption,
      introText,
      headers: inferTwoColHeaders(caption || '', introText || '', pairs),
      rows: pairs,
    };
  }

  // Case 5: Plain bullet list → clean numbered bordered table
  const rows = normalizedItems.map((item, idx) => [String(idx + 1), item]);
  return {
    caption,
    introText,
    headers: inferTwoColHeaders(caption || '', introText || '', rows),
    rows,
  };
}
