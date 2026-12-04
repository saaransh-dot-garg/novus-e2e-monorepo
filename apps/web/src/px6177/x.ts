export function openX(id: string): string {
  const opened = `open-${id}`;
  return opened;
}

export function saveX(id: string, draft: string): string {
  const saved = `${id}:${draft.trim()}`;
  window.pendo?.track("x_note_saved", { id });
  return saved;
}

export function closeX(id: string): string {
  const closed = `closed-${id}`;
  return closed;
}
