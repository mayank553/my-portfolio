"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import s from "./Mock.module.scss";

const QUERIES = [
  "scene where JK says 250 rupaye ka vada pav",
  "breakup scene from YJHD",
  "Eleven flips the van",
];

/** Types each query, holds, deletes, moves on. Static first query with reduced motion. */
function useTyping(enabled: boolean) {
  const [text, setText] = useState(QUERIES[0]);

  useEffect(() => {
    if (!enabled) return;
    // start from the fully typed first query (what the server rendered), hold, then delete
    let q = 0;
    let i = QUERIES[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const full = QUERIES[q];
      if (!deleting) {
        i++;
        setText(full.slice(0, i));
        if (i === full.length) {
          deleting = true;
          timer = setTimeout(step, 1800);
          return;
        }
        timer = setTimeout(step, 55 + Math.random() * 45);
      } else {
        i -= 2;
        setText(full.slice(0, Math.max(0, i)));
        if (i <= 0) {
          deleting = false;
          i = 0;
          q = (q + 1) % QUERIES.length;
          timer = setTimeout(step, 400);
          return;
        }
        timer = setTimeout(step, 22);
      }
    };
    timer = setTimeout(step, 1800);
    return () => clearTimeout(timer);
  }, [enabled]);

  return text;
}

export default function SceneSenseMock() {
  const reduced = useReducedMotion();
  const text = useTyping(!reduced);

  return (
    <>
      <div className={s.search}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className={s.query}>
          <span className="visually-hidden">{`Example searches: ${QUERIES.join("; ")}`}</span>
          <span aria-hidden="true">{text}</span>
        </span>
        <span className={s.caret} aria-hidden="true" />
      </div>
      <div className={s.result}>
        <div className={s.thumb} aria-hidden="true" />
        <div>
          <div className={s.small}>Closest scene match</div>
          <div>Episode 04 · 00:42:10</div>
          <span className={s.play}>▶ Play scene</span>
        </div>
      </div>
    </>
  );
}
