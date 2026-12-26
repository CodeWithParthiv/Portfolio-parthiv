import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

// Runs `animate(root)` only for visitors who allow motion; reverts on unmount.
// `animate` must be defined outside the component so it stays the same function.
export function useMotion(animate) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => animate(root.current));
    return () => mm.revert();
  }, [animate]);
  return root;
}
