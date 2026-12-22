"use client";
import { useState, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Instance } from "swiper";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";
import { hero } from "@/config/studio";
import { Photo } from "./Photo";
import { Chat } from "./Enquiry";

export const pad = (index: number) => String(index).padStart(2, "0");
export function Arrows({ slider, name }: { slider?: Instance; name: string }) {
  return (
    <div className="arrows">
      <button
        aria-label={"Previous " + name}
        onClick={() => slider?.slidePrev()}
      >
        <ArrowLeft />
      </button>
      <button aria-label={"Next " + name} onClick={() => slider?.slideNext()}>
        <ArrowRight />
      </button>
    </div>
  );
}
export function Hero({ children }: { children: ReactNode }) {
  const [slider, setSlider] = useState<Instance>(),
    [index, setIndex] = useState(0);
  const reduced = useReducedMotion(),
    current = hero[index];
  return (
    <section id="home" className="hero" aria-label="Featured room concepts">
      <Swiper
        rewind
        speed={reduced ? 0 : 750}
        onSwiper={setSlider}
        onSlideChange={(s) => setIndex(s.realIndex)}
      >
        {hero.map((slide, i) => (
          <SwiperSlide key={slide.image}>
            <Photo id={slide.image} priority={!i} sizes="100vw" />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="heroBody shell">{children}</div>
      <div className="heroBottom shell">
        <div className="flex items-center gap-6">
          <Arrows slider={slider} name="room" />
          <div className="counter" aria-live="polite">
            {pad(index + 1)}
            <span>
              <i style={{ width: ((index + 1) / hero.length) * 100 + "%" }} />
            </span>
            <small>{pad(hero.length)}</small>
          </div>
        </div>
        <a className="scrollcue" href="#about">
          <ArrowDown size={17} />
          Scroll to explore
        </a>
        <Chat
          className="roomChat"
          request={{
            kind: "project",
            name: current.name + " · " + current.room,
          }}
          label={"Enquire about " + current.room}
        >
          {current.room} <ArrowUpRight size={16} />
        </Chat>
      </div>
    </section>
  );
}
