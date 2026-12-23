"use client";

import { useEffect } from "react";

// Delegated feedback covers native controls and dynamically mounted overlays.
// Never intercept pointer gestures or delay the underlying action.
export function InteractionFeedback() {
  useEffect(() => {
    let current: HTMLElement | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const clear = () => {
      clearTimeout(timer);
      current?.removeAttribute("data-fin-pressed");
      current = null;
    };
    const click = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const target = event.target instanceof Element ? event.target : null;
      const control = target?.closest<HTMLElement>('button, a[href], [role="button"], [role="tab"], input[type="submit"], summary');
      if (!control || control.closest('[inert], [data-fin-feedback="off"]') || control.matches(':disabled, [aria-disabled="true"], [aria-busy="true"], .fin-money-key, .fin-sheet-handle')) return;
      clear();
      current = control;
      control.setAttribute("data-fin-pressed", "true");
      timer = setTimeout(clear, 180);
    };
    document.addEventListener("click", click, true);
    window.addEventListener("pagehide", clear);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener("pagehide", clear);
      clear();
    };
  }, []);
  return null;
}
