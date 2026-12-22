"use client";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Instance } from "swiper";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X, ArrowUpRight, MoveHorizontal } from "lucide-react";
import {
  filters,
  projects,
  type Project,
  type ImageKey,
} from "@/config/studio";
import { Photo } from "./Photo";
import { Chat } from "./Enquiry";
import { Arrows, pad } from "./Hero";

function description(p: Project) {
  return [p.concept ? "Concept" : "", p.location, p.property, p.style]
    .filter(Boolean)
    .join(" · ");
}
function Lightbox({
  items,
  start,
  close,
}: {
  items: Project[];
  start: number;
  close: () => void;
}) {
  const [slider, setSlider] = useState<Instance>(),
    [index, setIndex] = useState(start);
  const reduced = useReducedMotion(),
    ref = useRef<HTMLDialogElement>(null);
  const project = items[index];
  useEffect(() => {
    const el = ref.current!,
      prior = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (prior instanceof HTMLElement) prior.focus({ preventScroll: true });
    };
  }, []);
  return (
    <motion.dialog
      className="lightbox"
      ref={ref}
      aria-label="Project gallery"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") slider?.slidePrev();
        if (e.key === "ArrowRight") slider?.slideNext();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
    >
      <div className="flex items-center justify-between">
        <span>
          {pad(index + 1)} / {pad(items.length)}
        </span>
        <button aria-label="Close project" onClick={close}>
          <X />
        </button>
      </div>
      <Swiper
        initialSlide={start}
        rewind
        speed={reduced ? 0 : 400}
        onSwiper={setSlider}
        onSlideChange={(s) => setIndex(s.realIndex)}
      >
        {items.map((item) => (
          <SwiperSlide key={item.name}>
            <Photo id={item.image} sizes="100vw" />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="lightControls">
        <div aria-live="polite">
          <h3>{project.name}</h3>
          <small>{description(project)}</small>
        </div>
        {items.length > 1 && <Arrows name="project" slider={slider} />}
        <Chat request={{ kind: "project", name: project.name }} className="btn">
          Get a Similar Design <ArrowUpRight size={18} />
        </Chat>
      </div>
    </motion.dialog>
  );
}

export function Gallery() {
  const [filter, setFilter] =
    useState<(typeof filters)[number]>("All Projects");
  const [start, setStart] = useState<number | null>(null),
    reduced = useReducedMotion();
  const items = projects.filter(
    (p) => filter === filters[0] || p.filters.includes(filter),
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="gallery">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((project, i) => (
            <motion.button
              key={project.image}
              layout={!reduced ? "position" : false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.28 }}
              onClick={() => setStart(i)}
              aria-haspopup="dialog"
            >
              <Photo
                id={project.image}
                sizes="(min-width:1024px) 31vw,(min-width:640px) 46vw, 94vw"
              />
              <span className="view">
                View Project <ArrowUpRight size={17} />
              </span>
              <span className="projectTitle">{project.name}</span>
              <small>{description(project)}</small>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {start !== null && (
          <Lightbox items={items} start={start} close={() => setStart(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

export function Comparison({
  before,
  after,
  name,
}: {
  before: ImageKey;
  after: ImageKey;
  name: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className="compare" ref={ref}>
      <Photo id={after} sizes="90vw" />
      <Photo id={before} sizes="90vw" />
      <span>Before</span>
      <span>After</span>
      <i>
        <MoveHorizontal />
      </i>
      <input
        aria-label={"Compare before and after for " + name}
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        onInput={(e) =>
          ref.current?.style.setProperty("--split", e.currentTarget.value + "%")
        }
      />
    </div>
  );
}
