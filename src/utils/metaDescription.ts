/** Search results cut a description near this length. */
const MAX_LENGTH = 160;

/** The summary, with the extra sentence only when both fit in a search result. */
export function metaDescription(summary: string, extra: string): string {
  const full = `${summary} ${extra}`;
  return full.length <= MAX_LENGTH ? full : summary;
}
