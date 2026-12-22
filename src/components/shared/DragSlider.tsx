"use client";

import {
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { hasDragged, seekLoop } from "./infinite-slider";

interface DragSliderProps {
  children: ReactNode;
  gapClassName?: string;
  className?: string;
  "aria-label"?: string;
}

/** How quickly a flick settles back to the marquee's own speed. */
const GLIDE_MS = 325;
const FOCUS_MARGIN_PX = 64;

/**
 * The movement is a CSS transform animation (`.marquee-track`), so it starts
 * with the first paint and keeps running while the main thread is busy.
 * JavaScript only seeks that animation while someone drags it.
 */
export default function DragSlider({
  children,
  gapClassName = "gap-12",
  className = "",
  "aria-label": ariaLabel,
}: DragSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const glideRef = useRef(0);
  const moved = useRef(false);
  const drag = useRef<{
    startX: number;
    lastX: number;
    lastAt: number;
    velocity: number;
  } | null>(null);

  useEffect(() => () => cancelAnimationFrame(glideRef.current), []);

  /** Undefined when reduced motion turns the animation off. */
  const getLoop = () => {
    const track = trackRef.current;
    const animation = track?.getAnimations()[0];
    if (!track || !animation) return undefined;
    return {
      animation,
      loopWidth: track.offsetWidth / 2,
      duration: Number(animation.effect?.getComputedTiming().duration),
    };
  };

  const moveBy = (deltaPx: number) => {
    const loop = getLoop();
    if (!loop) return;
    const { animation, loopWidth, duration } = loop;
    const time = Number(animation.currentTime);
    animation.currentTime = seekLoop({ time, deltaPx, loopWidth, duration });
  };

  const glide = (velocity: number) => {
    const loop = getLoop();
    if (!loop) return;
    const cruise = loop.loopWidth / loop.duration;
    let extra = velocity - cruise;
    let last = performance.now();
    const step = (now: number) => {
      const elapsed = Math.max(0, now - last);
      last = now;
      extra *= Math.exp(-elapsed / GLIDE_MS);
      if (Math.abs(extra) < cruise / 4) {
        loop.animation.playbackRate = 1;
        return;
      }
      moveBy((cruise + extra) * elapsed);
      glideRef.current = requestAnimationFrame(step);
    };
    glideRef.current = requestAnimationFrame(step);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    moved.current = false;
    drag.current = {
      startX: event.clientX,
      lastX: event.clientX,
      lastAt: event.timeStamp,
      velocity: 0,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (!state) return;
    if (!moved.current) {
      if (!hasDragged(state.startX, event.clientX)) return;
      const animation = getLoop()?.animation;
      if (!animation) return;
      // Take over only for a real drag, so page scrolls never stall the strip.
      moved.current = true;
      cancelAnimationFrame(glideRef.current);
      animation.playbackRate = 0;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const deltaPx = state.lastX - event.clientX;
    const elapsed = Math.max(1, event.timeStamp - state.lastAt);
    state.velocity = 0.7 * (deltaPx / elapsed) + 0.3 * state.velocity;
    state.lastX = event.clientX;
    state.lastAt = event.timeStamp;
    moveBy(deltaPx);
  };

  const endDrag = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state || !moved.current) return;
    const held = event.timeStamp - state.lastAt > 80;
    glide(held ? 0 : state.velocity);
  };

  const onFocus = (event: FocusEvent<HTMLElement>) => {
    const loop = getLoop();
    const { target } = event;
    if (!loop || !target.matches(":focus-visible")) return;
    // The strip pauses on keyboard focus; bring the focused item into view.
    cancelAnimationFrame(glideRef.current);
    loop.animation.playbackRate = 1;
    loop.animation.currentTime = seekLoop({
      ...loop,
      time: 0,
      deltaPx: target.offsetLeft - FOCUS_MARGIN_PX,
    });
  };

  return (
    <section
      aria-label={ariaLabel}
      className={`marquee mask-fade-edges hide-scrollbar relative cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing motion-reduce:cursor-auto motion-reduce:touch-auto motion-reduce:overflow-x-auto ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onFocus={onFocus}
      onScroll={(event) => {
        // Focusing a link scrolls this box natively; the animation owns the offset.
        if (getLoop()) event.currentTarget.scrollLeft = 0;
      }}
      onClickCapture={(event) => {
        // Keyboard clicks have no detail and never end a drag.
        if (moved.current && event.detail !== 0) {
          event.preventDefault();
          event.stopPropagation();
        }
        moved.current = false;
      }}
    >
      <div ref={trackRef} className="marquee-track flex w-max items-stretch">
        <div className={`flex shrink-0 items-stretch ${gapClassName}`}>
          {children}
          <span className="w-0 shrink-0" aria-hidden="true" />
        </div>
        <div
          className={`flex shrink-0 items-stretch ${gapClassName}`}
          aria-hidden="true"
          inert
        >
          {children}
          <span className="w-0 shrink-0" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
