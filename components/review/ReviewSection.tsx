"use client";

import { CommentIcon } from "@/components/icons";
import { useReview } from "./ReviewProvider";
import styles from "./review.module.css";

/** Wraps a page section so the reviewer can pin a note to it in comment mode. */
export function ReviewSection({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  const { picking, startNote, state, direction } = useReview();
  const count = state.notes.filter((n) => n.direction === direction && n.section === id).length;

  return (
    <div className={styles.section} data-review-section={id}>
      {children}
      {picking && (
        <button
          type="button"
          className={styles.pickOverlay}
          onClick={() => startNote(id, label)}
          aria-label={`Comment on ${label}`}
        >
          <span className={styles.pickChip}>
            <CommentIcon size={15} />
            Comment on “{label}”
            {count > 0 && <span className={styles.pickCount}>{count}</span>}
          </span>
        </button>
      )}
    </div>
  );
}
