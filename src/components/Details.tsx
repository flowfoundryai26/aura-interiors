"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { animate, createScope, onScroll } from "animejs";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Instance } from "swiper";
import { Star } from "lucide-react";
import { stats, steps, verifiedReviews } from "@/config/studio";
import { Photo } from "./Photo";
import { Arrows, pad } from "./Hero";

export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduced ? {} : { y: [14, 0], opacity: [0.8, 1] }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDListElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current!;
    if (reduced) return;
    const scope = createScope({ root: el });
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      scope.add(() => {
        el.querySelectorAll("dd").forEach((dd) => {
          const value = Number(dd.dataset.value),
            counter = { value: 0 };
          animate(counter, {
            value,
            duration: 1200,
            ease: "outQuad",
            onUpdate: () => {
              dd.innerText = String(Math.round(counter.value));
            },
          });
        });
      });
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      scope.revert();
    };
  }, [reduced]);
  return (
    <dl ref={ref} className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats
        .filter((s) => s.verified)
        .map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd data-value={s.value}>{s.value}</dd>
          </div>
        ))}
    </dl>
  );
}
export function Process() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const root = ref.current!;
    if (reduced) return;
    const scope = createScope({ root });
    scope.add(() => {
      animate(".track i", {
        scaleX: [0, 1],
        scaleY: [0, 1],
        ease: "linear",
        autoplay: onScroll({
          target: root,
          enter: "bottom-=40 top",
          leave: "center bottom",
          sync: true,
        }),
      });
    });
    return () => {
      scope.revert();
    };
  }, [reduced]);
  return (
    <div ref={ref} className="steps">
      <div className="track">
        <i />
      </div>
      {steps.map(([name, detail], i) => (
        <div className="step" key={name}>
          <button
            aria-expanded={i === active}
            aria-controls={"step" + i}
            onClick={() => setActive(i)}
          >
            <span>{pad(i + 1)}</span>
            {name}
          </button>
          <p id={"step" + i} hidden={i !== active}>
            {detail}
          </p>
        </div>
      ))}
    </div>
  );
}
export function Reviews() {
  const [slider, setSlider] = useState<Instance>(),
    reduce = useReducedMotion();
  return (
    <div className="reviews">
      <Swiper rewind speed={reduce ? 0 : 450} onSwiper={setSlider}>
        {verifiedReviews.map((r) => (
          <SwiperSlide key={r.name + r.location}>
            <blockquote>“{r.review}”</blockquote>
            <div className="flex items-center justify-center gap-3">
              {r.photo ? (
                <Photo id={r.photo} sizes="60px" />
              ) : (
                <span>
                  {r.name
                    .split(" ")
                    .map((s) => s[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              )}
              <div>
                {r.name}
                <small className="block">
                  {r.location} · {r.property}
                </small>
              </div>
            </div>
            <div
              aria-label={r.rating + " out of 5 stars"}
              className="flex justify-center gap-1 mt-3"
            >
              {Array.from({ length: r.rating }, (_, i) => (
                <Star size={16} fill="currentColor" key={i} />
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {verifiedReviews.length > 1 && <Arrows slider={slider} name="review" />}
    </div>
  );
}
