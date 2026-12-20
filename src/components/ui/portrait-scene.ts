import { createPrint, toneOrder } from "./portrait-renderer";
import { projectFrame } from "./portrait-frame";
import { playEntrance, bindTextEffects } from "./portrait-entrance";

function staticPrint(photo: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const n = canvas.width, height = canvas.height;
  const cut = Math.round(n*.64), source = Math.round(photo.naturalHeight*.64);
  ctx.drawImage(photo, 0,0,photo.naturalWidth,source, 0,0,n,cut);
  ctx.drawImage(photo, 0,source,photo.naturalWidth,photo.naturalHeight-source, 0,cut,n,height-cut);
  const pixels = ctx.getImageData(0,0,n,height);
  const data = pixels.data;
  for (let i = 0; i < n*height; i++) {
    const k = 4*i;
    const luma = (data[k]*.3 + data[k+1]*.59 + data[k+2]*.11)/255;
    const light = Math.min(1, luma*1.15-.045);
    const col = Math.floor((i%n)/2)%4, row = Math.floor((height-1-Math.floor(i/n))/2)%4;
    const threshold = toneOrder[col + row*4];
    data[k+3] = data[k+3] > 127 && light*(.78 + .14*light) < threshold/17 ? 255 : 0;
    data[k] = data[k+1] = data[k+2] = 0;
  }
  ctx.putImageData(pixels,0,0);
}

export function mountPortrait(hero: HTMLElement) {
  const image = hero.querySelector<HTMLImageElement>(".studio-ghost")!;
  const depth = hero.querySelector<HTMLImageElement>(".studio-depth")!;
  const canvas = hero.querySelector<HTMLCanvasElement>(".studio-print")!;
  const backup = hero.querySelector<HTMLCanvasElement>(".studio-static")!;
  const art = hero.querySelector<HTMLElement>(".studio-art")!;
  const path = hero.querySelector<SVGPathElement>(".studio-wire path")!;
  const tag = hero.querySelector<HTMLElement>(".studio-tag")!;
  const cursor = hero.querySelector<HTMLElement>(".studio-pointer")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine)");
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let renderer: ReturnType<typeof createPrint>;
  let w = 0, h = 0, side = 0, top = 0;
  let x = 0, y = 0, targetX = 0, targetY = 0;
  let yaw = 0, pitch = 0, cursorX = 0, cursorY = 0;
  let visible = false, interacted = false, ready = false, running = false;
  let frame = 0, last = 0, time = 0;
  let calm = 1, wake = 0, trailX = 0, trailY = 0;
  bindTextEffects(hero, reduced, listeners.signal);

  function project() {
    const box = projectFrame(w,h,yaw,pitch);
    path.setAttribute("d", box.wire);
    art.style.setProperty("--outline", box.clip);
    tag.style.transform = box.label;
    image.style.setProperty("--pan-x", (x * side * .009) + "px");
    image.style.setProperty("--pan-y", (y * side * .006) + "px");
  }

  function draw() {
    if (!ready || !side) return;
    renderer?.draw({
      x, y, time, wake, calm, motion: reduced.matches ? 0 : 1,
      u: .5 + x*w/(2*side), v: ((1+y)*h/2-top)/side,
      trailU: .5 + trailX*w/(2*side), trailV: ((1+trailY)*h/2-top)/side,
    });
  }

  function tick(now: number) {
    frame = 0;
    if (!visible || !running || reduced.matches) return;
    const dt = Math.min(100, Math.max(0, now-last));
    const moving = Math.abs(targetX-x) + Math.abs(targetY-y) +
      Math.abs(.42*targetX-yaw) + Math.abs(.55*targetY-pitch) > .0001;
    if (moving || wake > .005 || dt >= 32) {
      last = now;
      time += dt/1000;
      const follow = 1-Math.exp(-dt/158);
      cursorX += ((1+targetX)*w/2-cursorX)*follow;
      cursorY += ((1+targetY)*h/2-cursorY)*follow;
      if (hero.hasAttribute("data-tracking")) {
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%,-50%)`;
      }
      const ease = 1-Math.exp(-dt/200);
      const travel = Math.hypot((targetX-x)*w, (targetY-y)*h)/side;
      x += (targetX-x)*ease;
      y += (targetY-y)*ease;
      // Smooth the pointer and rotation separately. The frame carries on
      // turning for a moment after the pointer has stopped.
      yaw += (.42*x-yaw)*ease;
      pitch += (.55*y-pitch)*ease;
      if (moving) project();
      const distance = Math.hypot(x*w/2,(1+y)*h/2-top-.38*side)/side;
      const focus = Math.max(0, Math.min(1, 1.5-distance*4));
      calm += (focus-calm)*(1-Math.exp(-dt/(focus>calm ? 460 : 790)));
      trailX += (x-trailX)*ease*.65;
      trailY += (y-trailY)*ease*.65;
      wake = Math.max(wake*Math.exp(-dt/560), Math.min(1,travel*3));
      draw();
    }
    if (renderer || moving) frame = requestAnimationFrame(tick);
  }

  function update() {
    if (visible && running && ready && !frame && !reduced.matches) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function hidePointer() {
    hero.removeAttribute("data-tracking");
  }

  function size() {
    if (!hero.clientWidth || !image.clientWidth) return;
    w = hero.clientWidth;
    h = hero.clientHeight;
    const sheet = canvas.hidden ? backup : canvas;
    side = sheet.clientWidth;
    top = sheet.offsetTop;
    if (!interacted || reduced.matches) {
      cursorX = w/2;
      cursorY = h/2;
      x = trailX = targetX = 0;
      y = trailY = targetY = 2*(top + .43*side)/h - 1;
      calm = 1;
      wake = 0;
      if (reduced.matches) {
        yaw = pitch = 0;
        hidePointer();
      }
    }
    // One pixel per CSS pixel. The shader prints two-pixel squares before
    // the browser scales to the screen, including at fractional zoom.
    const pixels = Math.min(1920, side);
    const rows = Math.round(pixels*1.16);
    if (canvas.width !== pixels) canvas.width = pixels;
    if (canvas.height !== rows) canvas.height = rows;
    if (ready && !renderer) {
      backup.width = pixels;
      backup.height = rows;
      staticPrint(image, backup);
    }
    project();
    draw();
    update();
  }

  function load() {
    if (ready || !image.complete || !depth.complete) return;
    if (depth.naturalWidth && image.naturalWidth) renderer = createPrint(canvas, image, depth);
    backup.hidden = !!renderer;
    canvas.hidden = !renderer;
    ready = image.naturalWidth > 0;
    size();
    playEntrance(hero, () => {
      running = true;
      update();
    }, listeners.signal);
  }

  function point(event: PointerEvent) {
    if (!ready || reduced.matches || !w || hero.querySelector("dialog[open]")) return;
    const bounds = hero.getBoundingClientRect();
    const px = event.clientX - bounds.left, py = event.clientY - bounds.top;
    if (fine.matches && event.pointerType !== "touch") {
      hero.setAttribute("data-tracking", "");
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%,-50%)`;
    }
    interacted = true;
    targetX = Math.max(-1,Math.min(1, 2*px/w-1));
    targetY = Math.max(-1,Math.min(1, 2*py/h-1));
    update();
  }

  function lost(event: Event) {
    event.preventDefault();
    renderer?.dispose();
    renderer = undefined;
    canvas.hidden = true;
    backup.hidden = false;
    size();
  }

  const resize = new ResizeObserver(size);
  resize.observe(hero);
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) update();
    else hidePointer();
  });
  viewport.observe(hero);
  for (const asset of [image, depth]) {
    asset.addEventListener("load", load, options);
    asset.addEventListener("error", load, options);
  }
  canvas.addEventListener("webglcontextlost", lost, options);
  hero.addEventListener("pointermove", point, options);
  hero.addEventListener("pointerdown", point, options);
  hero.addEventListener("pointerleave", hidePointer, options);
  hero.addEventListener("pointercancel", hidePointer, options);
  reduced.addEventListener("change", size, options);
  window.addEventListener("blur", hidePointer, options);
  load();

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    resize.disconnect();
    viewport.disconnect();
    renderer?.dispose();
  };
}
