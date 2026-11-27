const SEP = ' | ';

export const splitField = (value: string | null | undefined): string[] =>
  (value ?? '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

export const joinField = (items: string[]) =>
  items
    .map((s) => s.trim())
    .filter(Boolean)
    .join(SEP);
