import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { areas, type Area } from "../data/areas";
import { HeartMascot, Octagon } from "./Art";

/** Tiles orbit the heart on a tilted ellipse; nearer tiles grow and sit in front. Click one to open it. */
export function Orbit() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const paused = useRef(false);
  const [open, setOpen] = useState<Area | null>(null);

  useEffect(() => {
    let a = 0;
    let last = performance.now();
    let raf = 0;
    const n = areas.length;
    const place = () => {
      const el = stage.current;
      if (!el) return;
      const rx = el.clientWidth * 0.4;
      const ry = el.clientHeight * 0.26;
      tiles.current.forEach((t, i) => {
        if (!t) return;
        const ang = a + (i / n) * Math.PI * 2;
        const depth = (Math.sin(ang) + 1) / 2; // 0 back, 1 front
        const x = Math.cos(ang) * rx;
        const y = Math.sin(ang) * ry;
        const s = 0.72 + depth * 0.5;
        t.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${s})`;
        t.style.zIndex = String(depth > 0.5 ? 20 + Math.round(depth * 10) : Math.round(depth * 10));
        t.style.filter = `brightness(${0.7 + depth * 0.3})`;
      });
    };
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!paused.current && !reduce && !open) a += dt * 0.00018;
      place();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div
        className="orbit"
        ref={stage}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
      >
        <div className="orbit-core float-b">
          <HeartMascot />
        </div>
        {areas.map((ar, i) => (
          <button
            key={ar.id}
            ref={(el) => (tiles.current[i] = el)}
            className="tile"
            onClick={() => setOpen(ar)}
            aria-label={`Open ${ar.name}`}
          >
            <span className={`tile-bob float-${"abc"[i % 3]}`} style={{ animationDelay: `${i * -0.7}s` }}>
              <Octagon color={ar.color} side={ar.side} icon={ar.icon} />
              <span className="tile-name">{ar.name}</span>
            </span>
          </button>
        ))}
      </div>

      {/* phones and small screens: a grid of the same tiles */}
      <div className="tile-grid">
        {areas.map((ar, i) => (
          <button key={ar.id} className="tile static" onClick={() => setOpen(ar)}>
            <span className={`tile-bob float-${"abc"[i % 3]}`}>
              <Octagon color={ar.color} side={ar.side} icon={ar.icon} />
              <span className="tile-name">{ar.name}</span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="modal-back" onClick={() => setOpen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="sign modal"
              role="dialog"
              aria-modal="true"
              aria-label={open.name}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 120, scale: 0.8, rotate: -4, opacity: 0 }}
              animate={{ y: 0, scale: 1, rotate: -1, opacity: 1 }}
              exit={{ y: 80, scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            >
              <span className="rivet l" aria-hidden="true" />
              <span className="rivet r" aria-hidden="true" />
              <div className="sign-panel">
                <button className="close" onClick={() => setOpen(null)} aria-label="Close">
                  ×
                </button>
                <div className="modal-head">
                  <div className="modal-icon">
                    <Octagon color={open.color} side={open.side} icon={open.icon} />
                  </div>
                  <div>
                    <h3>{open.name}</h3>
                    <p>{open.blurb}</p>
                  </div>
                </div>
                <ul className="modal-list">
                  {open.items.map((it) => (
                    <li key={it.label}>
                      {it.url ? (
                        <a href={it.url} target="_blank" rel="noreferrer">
                          {it.label} ↗
                        </a>
                      ) : (
                        <b>{it.label}</b>
                      )}
                      {it.sub && <span>{it.sub}</span>}
                    </li>
                  ))}
                </ul>
                <a className="btn" href={`#${open.section}`} onClick={() => setOpen(null)}>
                  See it on the page
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
