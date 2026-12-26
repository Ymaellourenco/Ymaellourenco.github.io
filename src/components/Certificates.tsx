import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certificates } from "../data/certificates";
import type { CertCategory } from "../data/types";

const order: CertCategory[] = [
  "Medicine & Emergency",
  "Research & Science",
  "Computer Science",
  "Service & Security",
  "Education & Languages",
];

/** Accordion of certificate categories, styled like a FAQ panel. */
export function Certificates() {
  const [open, setOpen] = useState<CertCategory | null>("Medicine & Emergency");

  return (
    <div className="acc">
      {order.map((cat) => {
        const list = certificates.filter((c) => c.category === cat);
        const isOpen = open === cat;
        return (
          <div key={cat} className={isOpen ? "acc-item on" : "acc-item"}>
            <button className="acc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : cat)}>
              <span className="acc-star" aria-hidden="true">★</span>
              <span className="acc-title">{cat}</span>
              <span className="acc-count">{list.length}</span>
              <span className="acc-chev" aria-hidden="true">⌄</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul
                  className="acc-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {list.map((c) => {
                    const href = c.file || c.url;
                    return (
                      <li key={c.title + c.issuer}>
                        <div>
                          <b>{c.title}</b>
                          <span>
                            {c.issuer}
                            {c.date ? ` · ${c.date}` : ""}
                            {c.note ? ` · ${c.note}` : ""}
                          </span>
                        </div>
                        {href && (
                          <a href={href} target="_blank" rel="noreferrer">
                            View
                          </a>
                        )}
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
