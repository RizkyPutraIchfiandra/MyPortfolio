import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Topbar() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`topbar ${stuck ? "is-stuck" : ""}`}>
        <a className="brand" href="#top" aria-label="Andra — back to top">
          <span className="brand__mark" aria-hidden="true">
            A
          </span>
          ANDRA.DEV
        </a>
        <nav className="menu" aria-label="Main">
          <div className="menu__rail">
            {links.map((l) => (
              <a key={l.href} className="menu__btn" href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
        </nav>
        <div className="topbar__end">
          <span className="topbar__status">
            <i aria-hidden="true" /> Open to work
          </span>
          <a className="btn btn--light btn--sm topbar__cta" href="#contact">
            Start a Project <ArrowUpRight className="btn__arw" />
          </a>
          <button
            type="button"
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-sheet"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-sheet"
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="sheet__head">
              <span className="brand">
                <span className="brand__mark" aria-hidden="true">
                  A
                </span>
                ANDRA.DEV
              </span>
              <button
                type="button"
                className="burger"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <nav className="sheet__links" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className="sheet__link"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + i * 0.05 }}
                >
                  {l.label}
                  <span>0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="sheet__cta">
              <a className="btn btn--light btn--lg" href="#contact" onClick={() => setOpen(false)}>
                Start a Project <ArrowUpRight />
              </a>
              <a className="btn btn--glass btn--lg" href="mailto:putrarizky0206@gmail.com">
                putrarizky0206@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
