export const LISTS = [
  { id: "want", label: "Want to visit", title: "Want to visit" },
  { id: "visited", label: "Visited", title: "Visited" },
  { id: "favourite", label: "Favourite", title: "Favourites" },
] as const;

export type ListId = (typeof LISTS)[number]["id"];
export type SavedCafe = { lists: ListId[]; note?: string };
export type SavedCafes = Record<string, SavedCafe>;

function parse(text: string | null): unknown {
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

// `earlier` is the plain list of ids kept before there were lists; those cafés become "Want to visit".
export function readSaved(stored: string | null, earlier: string | null): SavedCafes {
  if (stored === null) {
    const ids = parse(earlier);
    return Object.fromEntries((Array.isArray(ids) ? ids : []).filter((id) => typeof id === "string").map((id) => [id, { lists: ["want"] }]));
  }
  const saved = parse(stored);
  if (!saved || typeof saved !== "object") return {};
  return Object.fromEntries(
    Object.entries(saved as Record<string, { lists?: unknown; note?: unknown } | null>).flatMap(([id, entry]) => {
      const lists = LISTS.map((list) => list.id).filter((list) => Array.isArray(entry?.lists) && entry.lists.includes(list));
      const note = typeof entry?.note === "string" ? entry.note : "";
      return lists.length || note ? [[id, { lists, ...(note && { note }) }]] : [];
    })
  );
}

function put(saved: SavedCafes, id: string, { lists, note }: SavedCafe): SavedCafes {
  if (lists.length || note) return { ...saved, [id]: { lists, ...(note && { note }) } };
  const { [id]: _, ...rest } = saved;
  return rest;
}

export function toggleList(saved: SavedCafes, id: string, list: ListId): SavedCafes {
  const { lists = [], note } = saved[id] ?? {};
  if (lists.includes(list)) return put(saved, id, { lists: lists.filter((item) => item !== list), note });
  // Once you have been, it is no longer somewhere you want to go.
  const kept = list === "visited" ? lists.filter((item) => item !== "want") : lists;
  return put(saved, id, { lists: [...kept, list], note });
}

export const setNote = (saved: SavedCafes, id: string, note: string) => put(saved, id, { lists: saved[id]?.lists ?? [], note });
