/** Pattern ID from a glob key such as `./icon-swap/meta.ts`. */
const folderOf = (key: string) => key.split('/')[1];

/** Key glob results by pattern folder. */
export function byFolder<T>(modules: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(modules).map(([key, value]) => [folderOf(key), value]));
}

/** List glob results in `order`, then any folder that `order` does not name. */
export function inOrder<T>(modules: Record<string, T>, order: string[]): T[] {
  const entries = byFolder(modules);
  const missing = order.filter((id) => !entries[id]);
  if (missing.length > 0) throw new Error(`No pattern folder for: ${missing.join(', ')}`);
  const unlisted = Object.keys(entries).filter((id) => !order.includes(id));
  return [...order, ...unlisted].map((id) => entries[id]);
}
