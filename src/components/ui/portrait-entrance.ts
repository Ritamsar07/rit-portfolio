/** Fade the first frame in during the wipe. Start the live canvas once uncovered. */
export function playEntrance(hero: HTMLElement, onReveal: () => void, signal: AbortSignal) {
  const intro = document.getElementById("site-intro");
  const observer = new MutationObserver(sync);

  function sync() {
    const finished = !intro || intro.hidden;
    if (!finished && !intro.hasAttribute("data-revealing")) return;
    if (!hero.hasAttribute("data-printed")) {
      hero.toggleAttribute("data-instant", finished);
      hero.setAttribute("data-printed", "");
    }
    if (finished) {
      observer.disconnect();
      onReveal();
    }
  }

  if (intro && !intro.hidden) {
    observer.observe(intro, { attributeFilter: ["data-revealing", "hidden"] });
    signal.addEventListener("abort", () => observer.disconnect(), { once: true });
  }
  sync();
}

export function bindTextEffects(hero: HTMLElement, reduced: MediaQueryList, signal: AbortSignal) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  const options = { signal };
  const labels = hero.querySelectorAll<HTMLElement>(".roll > span");
  for (const label of labels) {
    const control = label.closest("a,button");
    if (!control) continue;
    let request = 0;
    function reset() {
      cancelAnimationFrame(request);
      label.removeAttribute("data-letters");
    }
    function scramble() {
      if (!hover.matches || reduced.matches) return;
      reset();
      const value = label.textContent ?? "";
      const start = performance.now();
      let lastFrame = -1;
      function step(t: number) {
        const frame = Math.floor((t-start)/45);
        if (frame >= 10) return reset();
        if (frame !== lastFrame) {
          lastFrame = frame;
          label.dataset.letters = Array.from(value, (letter,i) => {
            if (i < value.length*frame/10 || !/[a-z0-9]/i.test(letter)) return letter;
            return alphabet[Math.floor(Math.random()*alphabet.length)];
          }).join("");
        }
        request = requestAnimationFrame(step);
      }
      request = requestAnimationFrame(step);
    }
    control.addEventListener("pointerenter", scramble, options);
    control.addEventListener("focus", scramble, options);
    control.addEventListener("blur", reset, options);
    signal.addEventListener("abort", reset, { once: true });
  }
}
