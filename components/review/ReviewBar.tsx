"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, CommentIcon } from "@/components/icons";
import { directions, otherDirection, type Swatch } from "@/lib/directions";
import { useReview, type Preference } from "./ReviewProvider";
import styles from "./review.module.css";

const preferenceOptions: { value: Preference; label: string }[] = [
  { value: "modern", label: "A — Modern" },
  { value: "elegant", label: "B — Elegant" },
  { value: "mix", label: "A mix of both" },
  { value: "unsure", label: "Not sure yet" },
];

function Swatches({
  list,
  value,
  onPick,
  label,
}: {
  list: Swatch[];
  value: string;
  onPick: (v: string) => void;
  label: string;
}) {
  return (
    <div className={styles.swatches} role="group" aria-label={label}>
      {list.map((s) => (
        <button
          key={s.value}
          type="button"
          className={styles.swatch}
          style={{ background: s.value }}
          aria-pressed={value === s.value}
          aria-label={s.name}
          title={s.name}
          onClick={() => onPick(s.value)}
        />
      ))}
    </div>
  );
}

export function ReviewBar() {
  const r = useReview();
  const cfg = directions[r.direction];
  const other = directions[otherDirection(r.direction)];
  const notesHere = r.state.notes.filter((n) => n.direction === r.direction);
  const notesElsewhere = r.state.notes.filter((n) => n.direction !== r.direction);
  const [copied, setCopied] = useState(false);
  const focusRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (r.panelOpen && r.focusNoteId && focusRef.current) {
      focusRef.current.focus();
      focusRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
      r.clearFocusNote();
    }
  }, [r.panelOpen, r.focusNoteId, r]);

  const accentName = cfg.accents.find((a) => a.value === r.theme.accent)?.name;
  const text = r.feedbackText;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your feedback:", text);
    }
  };

  return (
    <>
      {r.picking && (
        <div className={styles.pickBanner} role="status">
          <span>Click any part of the page to leave a note on it.</span>
          <button type="button" onClick={() => r.setPicking(false)}>
            Cancel
          </button>
        </div>
      )}

      {!r.panelOpen && (
        <div className={styles.bar} role="region" aria-label="Design review">
          <span className={styles.barTitle}>
            <span className={styles.barDot} aria-hidden />
            <span>
              <strong>Direction {cfg.letter}</strong> · {cfg.label}
            </span>
          </span>
          <Link href={other.href} className={styles.barLink}>
            See {other.letter} · {other.label}
          </Link>
          <span className={styles.barSwatches}>
            <Swatches
              list={cfg.accents}
              value={r.theme.accent}
              onPick={(v) => r.setTheme({ accent: v })}
              label={`Accent colour, currently ${accentName}`}
            />
          </span>
          <button
            type="button"
            className={styles.barGhost}
            onClick={() => r.setPicking(!r.picking)}
            aria-pressed={r.picking}
          >
            {r.picking ? "Cancel" : "Comment on a section"}
          </button>
          <button
            type="button"
            className={styles.barCta}
            onClick={() => {
              r.setPicking(false);
              r.setPanelOpen(true);
            }}
          >
            <CommentIcon size={16} />
            Feedback
            {r.state.notes.length > 0 && (
              <span className={styles.barCount}>{r.state.notes.length}</span>
            )}
          </button>
        </div>
      )}

      {r.panelOpen && (
        <aside className={styles.panel} aria-label="Your feedback">
          <header className={styles.panelHead}>
            <div>
              <p className={styles.eyebrow}>
                Séra homepage · Direction {cfg.letter}
              </p>
              <h2 className={styles.panelTitle}>Your feedback</h2>
            </div>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => r.setPanelOpen(false)}
              aria-label="Close feedback"
            >
              <CloseIcon />
            </button>
          </header>

          <div className={styles.panelBody}>
            <p className={styles.help}>
              Your notes save on this device as you type. When you’re done, send them
              with the buttons at the bottom.
            </p>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Your name</span>
              <input
                className={styles.input}
                value={r.state.name}
                onChange={(e) => r.setName(e.target.value)}
                placeholder="Optional"
              />
            </label>

            <fieldset className={styles.fieldset}>
              <legend className={styles.fieldLabel}>Which direction do you prefer?</legend>
              <div className={styles.pills}>
                {preferenceOptions.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    className={styles.pill}
                    aria-pressed={r.state.preference === o.value}
                    onClick={() => r.setPreference(o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className={styles.field}>
              <span className={styles.fieldLabel}>Colours to try on this page</span>
              <div className={styles.swatchRow}>
                <span className={styles.swatchLabel}>Accent</span>
                <Swatches
                  list={cfg.accents}
                  value={r.theme.accent}
                  onPick={(v) => r.setTheme({ accent: v })}
                  label="Accent colour"
                />
              </div>
              <div className={styles.swatchRow}>
                <span className={styles.swatchLabel}>{cfg.tintLabel}</span>
                <Swatches
                  list={cfg.tints}
                  value={r.theme.tint}
                  onPick={(v) => r.setTheme({ tint: v })}
                  label={`${cfg.tintLabel} colour`}
                />
              </div>
            </div>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>
                Overall thoughts on {cfg.letter} · {cfg.label}
              </span>
              <textarea
                className={styles.textarea}
                rows={4}
                value={r.state.overall[r.direction]}
                onChange={(e) => r.setOverall(e.target.value)}
                placeholder="What do you like? What feels off?"
              />
            </label>

            <div className={styles.field}>
              <span className={styles.fieldLabel}>Notes on specific sections</span>
              {notesHere.length === 0 && (
                <p className={styles.help}>
                  No section notes yet. Pick a section on the page to comment on it.
                </p>
              )}
              {notesHere.map((n) => (
                <div key={n.id} className={styles.note}>
                  <div className={styles.noteHead}>
                    <span>{n.label}</span>
                    <button
                      type="button"
                      className={styles.linkBtn}
                      onClick={() => r.removeNote(n.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <textarea
                    ref={n.id === r.focusNoteId ? focusRef : undefined}
                    className={styles.textarea}
                    rows={3}
                    value={n.text}
                    onChange={(e) => r.updateNote(n.id, e.target.value)}
                    placeholder={`Your note on “${n.label}”`}
                    aria-label={`Note on ${n.label}`}
                  />
                </div>
              ))}
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => {
                  r.setPanelOpen(false);
                  r.setPicking(true);
                }}
              >
                + Comment on a section
              </button>
            </div>

            {(notesElsewhere.length > 0 || r.state.overall[otherDirection(r.direction)]) && (
              <p className={styles.help}>
                You also left feedback on {other.letter} · {other.label}. It’s included when
                you send.{" "}
                <Link href={other.href} className={styles.inlineLink}>
                  Open {other.label}
                </Link>
              </p>
            )}
          </div>

          <footer className={styles.panelFoot}>
            <span className={styles.fieldLabel}>Send your feedback</span>
            <div className={styles.sendRow}>
              <a
                className={styles.primaryBtn}
                href={`https://wa.me/?text=${encodeURIComponent(text)}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a
                className={styles.secondaryBtn}
                href={`mailto:?subject=${encodeURIComponent("Séra homepage — feedback")}&body=${encodeURIComponent(text)}`}
              >
                Email
              </a>
              <button type="button" className={styles.secondaryBtn} onClick={copy}>
                {copied ? "Copied" : "Copy text"}
              </button>
            </div>
          </footer>
        </aside>
      )}
    </>
  );
}
