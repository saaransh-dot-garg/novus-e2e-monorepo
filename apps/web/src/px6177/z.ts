export function openZ(id: string): string {
  const opened = `open-${id}`;
  return opened;
}

export function saveZ(id: string, draft: string): string {
  const saved = `${id}:${draft.toLowerCase()}`;
  window.pendo?.track("z_note_saved", { id });
  return saved;
}

export function closeZ(id: string): string {
  const closed = `closed-${id}`;
  return closed;
}
