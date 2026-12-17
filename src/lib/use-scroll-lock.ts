import { useEffect } from "react";

/**
 * Stops the page scrolling while `locked` is true.
 * The lock goes on <html>: it sets its own overflow-x, so browsers ignore overflow set on <body>.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const { style } = document.documentElement;
    const previousOverflow = style.overflow;
    const previousGutter = style.scrollbarGutter;
    style.overflow = "hidden";
    // Keep the scrollbar's space so the page does not shift sideways.
    style.scrollbarGutter = "stable";
    return () => {
      style.overflow = previousOverflow;
      style.scrollbarGutter = previousGutter;
    };
  }, [locked]);
}
