import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';

// How close to the end of the page counts as "at the bottom" (the last section then wins,
// even if it's too short to reach the line below).
const BOTTOM_TOLERANCE = 24;

// Returns the id of the section currently in view (the last one whose top has passed
// 35% of the screen), or null near the top of the page.
//
// A section the visitor jumps to with a link (/#contact) is highlighted straight away and
// stays highlighted until they scroll themselves (wheel, touch, keys, scrollbar): the glide there
// and a short last section can't make the highlight land on the wrong item.
export function useActiveSection(ids, enabled) {
  const { hash, key } = useLocation();
  const [active, setActive] = useState(null);
  const pinned = useRef(null);

  useEffect(() => {
    const target = hash.slice(1);
    pinned.current = enabled && ids.includes(target) ? target : null;
    if (pinned.current) setActive(pinned.current);
  }, [hash, key, ids, enabled]);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return undefined;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      if (pinned.current) return;
      let current = null;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE;
      setActive(atBottom && current ? ids[ids.length - 1] : current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // The visitor takes over: follow the scroll position again.
    const release = () => {
      if (!pinned.current) return;
      pinned.current = null;
      schedule();
    };
    const onKey = (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) release();
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchmove', release, { passive: true });
    window.addEventListener('mousedown', release); // also catches dragging the scrollbar
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchmove', release);
      window.removeEventListener('mousedown', release);
      window.removeEventListener('keydown', onKey);
    };
  }, [ids, enabled]);

  return active;
}
