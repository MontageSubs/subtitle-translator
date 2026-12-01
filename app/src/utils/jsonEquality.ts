function canonicalJson(value: unknown): string {
  return JSON.stringify(value, (_, entry) =>
    entry && typeof entry === "object" && !Array.isArray(entry)
      ? Object.fromEntries(Object.keys(entry).sort().map((key) => [key, (entry as Record<string, unknown>)[key]]))
      : entry);
}

export const isSameJson = (left: unknown, right: unknown): boolean => canonicalJson(left) === canonicalJson(right);
