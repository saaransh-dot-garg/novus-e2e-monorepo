export function openY(id: string): string {
  const opened = `open-${id}`;
  return opened;
}

export function saveY(id: string, draft: string): string {
  const saved = `${id}:${draft}`;
  window.pendo?.track("y_note_saved", { id });
  return saved;
}

export function closeY(id: string): string {
  const closed = `closed-${id}`;
  return closed;
}
