"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { createScope, animate } from "animejs";
import { navigation, studio } from "@/config/studio";

export function Brand({ draw = false }: { draw?: boolean }) {
  const root = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!draw || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scope = createScope({ root: root.current! });
    scope.add(() => {
      animate("path", {
        strokeDashoffset: [1, 0],
        duration: 1400,
        ease: "outQuad",
      });
    });
    return () => {
      scope.revert();
    };
  }, [draw]);
  return (
    <a
      ref={root}
      className="brand"
      href="#home"
      aria-label={studio.name + " home"}
    >
      <svg
        width="51"
        height="48"
        viewBox="0 0 60 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden
      >
        <path
          strokeDasharray="1"
          pathLength="1"
          d="M1 51 27 3 53 51H42L27 23 12 51H1M17 41H58L37 3 32 12"
        />
      </svg>
      <span>
        AURA<small>INTERIORS</small>
      </span>
    </a>
  );
}
function Drawer({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null),
    reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <motion.dialog
      id="menu"
      ref={ref}
      className="drawer"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
      aria-label="Site navigation"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <nav
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <div className="flex items-center justify-between">
          <Brand />
          <button aria-label="Close menu" onClick={close}>
            <X />
          </button>
        </div>
        {navigation.map(([id, title]) => (
          <a key={id} href={"#" + id}>
            {title}
            <ArrowUpRight size={20} />
          </a>
        ))}
        <a className="btn" href="#consultation">
          Get Free Consultation
          <ArrowUpRight size={19} />
        </a>
      </nav>
    </motion.dialog>
  );
}
export function Header() {
  const [active, setActive] = useState("home"),
    [solid, setSolid] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => {
    const parts = navigation.map(([id]) => document.getElementById(id)!);
    function update() {
      setSolid(window.scrollY > 20);
      setActive(
        parts
          .filter(
            (el) => el?.getBoundingClientRect().top < window.innerHeight * 0.32,
          )
          .pop()?.id || "home",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header className={solid ? "solid" : ""}>
      <div className="shell">
        <Brand draw />
        <nav aria-label="Main">
          {navigation.map(([id, title]) => (
            <a
              key={id}
              aria-current={id === active ? "location" : undefined}
              href={"#" + id}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {studio.phone && (
            <a href={"tel:" + studio.phone} aria-label="Call Aura Interiors">
              <Phone size={19} />
            </a>
          )}
          <a className="btn" href="#consultation">
            Get Free Consultation <ArrowUpRight size={17} />
          </a>
          <button
            aria-label="Open menu"
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && <Drawer close={() => setOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}
