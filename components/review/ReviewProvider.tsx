"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { directions, swatchName, type Direction } from "@/lib/directions";

export type Preference = "" | "modern" | "elegant" | "mix" | "unsure";

export type Note = {
  id: string;
  direction: Direction;
  section: string;
  label: string;
  text: string;
};

type Theme = { accent: string; tint: string };

type ReviewState = {
  name: string;
  preference: Preference;
  overall: Record<Direction, string>;
  notes: Note[];
  theme: Record<Direction, Theme>;
};

const STORAGE_KEY = "sera-review-v1";

const initialState: ReviewState = {
  name: "",
  preference: "",
  overall: { modern: "", elegant: "" },
  notes: [],
  theme: {
    modern: {
      accent: directions.modern.accents[0].value,
      tint: directions.modern.tints[0].value,
    },
    elegant: {
      accent: directions.elegant.accents[0].value,
      tint: directions.elegant.tints[0].value,
    },
  },
};

type ReviewContextValue = {
  direction: Direction;
  state: ReviewState;
  theme: Theme;
  setName: (name: string) => void;
  setPreference: (p: Preference) => void;
  setOverall: (text: string) => void;
  setTheme: (patch: Partial<Theme>) => void;
  startNote: (section: string, label: string) => void;
  updateNote: (id: string, text: string) => void;
  removeNote: (id: string) => void;
  picking: boolean;
  setPicking: (on: boolean) => void;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  focusNoteId: string | null;
  clearFocusNote: () => void;
  feedbackText: string;
};

const ReviewContext = createContext<ReviewContextValue | null>(null);

export function useReview() {
  const ctx = useContext(ReviewContext);
  if (!ctx) throw new Error("useReview must be used inside <ReviewProvider>");
  return ctx;
}

const preferenceLabel: Record<Preference, string> = {
  "": "Not chosen yet",
  modern: "A — Modern",
  elegant: "B — Elegant",
  mix: "A mix of both",
  unsure: "Not sure yet",
};

function compose(state: ReviewState): string {
  const lines: string[] = ["Séra homepage — feedback"];
  if (state.name.trim()) lines.push(`From: ${state.name.trim()}`);
  lines.push(`Preferred direction: ${preferenceLabel[state.preference]}`);

  (["modern", "elegant"] as Direction[]).forEach((d) => {
    const cfg = directions[d];
    const notes = state.notes.filter((n) => n.direction === d && n.text.trim());
    const overall = state.overall[d].trim();
    const theme = state.theme[d];
    const accentChanged = theme.accent !== cfg.accents[0].value;
    const tintChanged = theme.tint !== cfg.tints[0].value;
    if (!notes.length && !overall && !accentChanged && !tintChanged) return;

    lines.push("", `— ${cfg.letter} · ${cfg.label} —`);
    if (accentChanged || tintChanged) {
      lines.push(
        `Colours picked: accent ${swatchName(cfg.accents, theme.accent)}, ${cfg.tintLabel.toLowerCase()} ${swatchName(cfg.tints, theme.tint)}`,
      );
    }
    if (overall) lines.push(`Overall: ${overall}`);
    notes.forEach((n) => lines.push(`• ${n.label}: ${n.text.trim()}`));
  });

  return lines.join("\n");
}

export function ReviewProvider({
  direction,
  children,
}: {
  direction: Direction;
  children: React.ReactNode;
}) {
  const [state, setState] = useState<ReviewState>(initialState);
  const [picking, setPicking] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [focusNoteId, setFocusNoteId] = useState<string | null>(null);
  const loaded = useRef(false);

  // Notes live in this browser only; storage can be unavailable (private mode),
  // in which case the review still works for the session.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<ReviewState>;
        setState((s) => ({
          ...s,
          ...saved,
          overall: { ...s.overall, ...saved.overall },
          theme: {
            modern: { ...s.theme.modern, ...saved.theme?.modern },
            elegant: { ...s.theme.elegant, ...saved.theme?.elegant },
          },
          notes: Array.isArray(saved.notes) ? saved.notes : [],
        }));
      }
    } catch {
      /* ignore */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  useEffect(() => {
    if (!picking) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPicking(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [picking]);

  const setName = useCallback((name: string) => setState((s) => ({ ...s, name })), []);
  const setPreference = useCallback(
    (preference: Preference) => setState((s) => ({ ...s, preference })),
    [],
  );
  const setOverall = useCallback(
    (text: string) =>
      setState((s) => ({ ...s, overall: { ...s.overall, [direction]: text } })),
    [direction],
  );
  const setTheme = useCallback(
    (patch: Partial<Theme>) =>
      setState((s) => ({
        ...s,
        theme: { ...s.theme, [direction]: { ...s.theme[direction], ...patch } },
      })),
    [direction],
  );

  const startNote = useCallback(
    (section: string, label: string) => {
      const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      setState((s) => ({
        ...s,
        notes: [...s.notes, { id, direction, section, label, text: "" }],
      }));
      setPicking(false);
      setPanelOpen(true);
      setFocusNoteId(id);
    },
    [direction],
  );

  const updateNote = useCallback(
    (id: string, text: string) =>
      setState((s) => ({
        ...s,
        notes: s.notes.map((n) => (n.id === id ? { ...n, text } : n)),
      })),
    [],
  );

  const removeNote = useCallback(
    (id: string) => setState((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) })),
    [],
  );

  const value = useMemo<ReviewContextValue>(
    () => ({
      direction,
      state,
      theme: state.theme[direction],
      setName,
      setPreference,
      setOverall,
      setTheme,
      startNote,
      updateNote,
      removeNote,
      picking,
      setPicking,
      panelOpen,
      setPanelOpen,
      focusNoteId,
      clearFocusNote: () => setFocusNoteId(null),
      feedbackText: compose(state),
    }),
    [
      direction,
      state,
      setName,
      setPreference,
      setOverall,
      setTheme,
      startNote,
      updateNote,
      removeNote,
      picking,
      panelOpen,
      focusNoteId,
    ],
  );

  return <ReviewContext.Provider value={value}>{children}</ReviewContext.Provider>;
}
