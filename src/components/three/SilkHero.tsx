"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, whenReady } from "@/lib/env";

/**
 * Full-bleed "silk aurora" behind the hero: one fragment shader, raw WebGL
 * (no three.js, so nothing heavy to parse on phones). Folds of violet, teal
 * and pink light drift slowly; the key light follows the pointer and the silk
 * drifts as the page scrolls. The CSS gradient underneath is the instant first
 * paint and the fallback for no WebGL; reduced motion renders one still frame.
 */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform float t;
uniform float scroll;
uniform vec2 res;
uniform vec2 m;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }

// Long diagonal ribbons: ridges vary fast across the cloth and slowly along it,
// so every moment of the loop reads as folds of silk, never as round blobs.
float height(vec2 p){
  vec2 d = vec2(dot(p, vec2(0.80, -0.60)), dot(p, vec2(0.60, 0.80))); // across, along
  float x = d.x + 0.42*sin(d.y*0.95 + t*0.13) + 0.2*sin(d.y*1.9 - t*0.09 + 1.7);
  return 0.3*sin(x*3.2 + t*0.16) + 0.11*sin(x*6.4 - t*0.11 + d.y*0.8) + 0.2*sin(x*1.6 + d.y*1.1 + t*0.07);
}

vec3 pal(float x){
  x = fract(x);
  vec3 v = vec3(0.56, 0.49, 1.0), te = vec3(0.26, 0.94, 0.88), pk = vec3(1.0, 0.55, 0.78);
  if (x < 0.33) return mix(v, te, smoothstep(0.0, 1.0, x/0.33));
  if (x < 0.66) return mix(te, pk, smoothstep(0.0, 1.0, (x-0.33)/0.33));
  return mix(pk, v, smoothstep(0.0, 1.0, (x-0.66)/0.34));
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5*res) / res.y;
  float portrait = step(res.x, res.y);
  vec2 p = uv*mix(2.3, 3.0, portrait) + (m - 0.5)*0.18 + vec2(-0.45 + portrait*0.25, scroll*0.9);
  float h = height(p);
  float e = 0.006;
  vec3 n = normalize(vec3(-(height(p + vec2(e, 0.0)) - h)/e, -(height(p + vec2(0.0, e)) - h)/e, 2.2));
  vec3 L = normalize(vec3(-0.55 + (m.x-0.5)*1.2, 0.65 + (m.y-0.5)*0.8, 0.55));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float diff = clamp(dot(n, L), 0.0, 1.0);
  float spec = pow(max(dot(n, H), 0.0), 60.0);
  float sheen = pow(1.0 - n.z, 1.6);
  vec3 base = pal(0.16*h + 0.3*uv.x - 0.18*uv.y + t*0.01);
  vec3 col = base*(0.03 + 0.8*diff*diff) + base*sheen*0.75 + mix(base, vec3(1.0), 0.6)*spec*0.7;
  col = col / (1.0 + 0.22*col) * 1.12; // soft shoulder: highlights never clip to white
  // Landscape: the headline side (left) stays dark. Portrait: light pools low and right.
  float maskL = smoothstep(-0.75, 0.4, uv.x*0.95 - uv.y*0.3);
  float maskP = smoothstep(-0.7, 0.4, uv.x*0.6 - uv.y*0.9);
  col *= mix(0.09, 1.0, mix(maskL, maskP, portrait));
  col *= 1.0 - scroll*0.55;
  col = max(col, vec3(0.0235, 0.031, 0.059));
  col += (hash(gl_FragCoord.xy + fract(t)) - 0.5)*0.02;
  gl_FragColor = vec4(col, 1.0);
}`;

export function SilkHero() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    whenReady().then(() => {
      if (cancelled) return;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
      if (!gl) return; // keep the CSS fallback

      const compile = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return;
      const prog = gl.createProgram()!;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uT = gl.getUniformLocation(prog, "t");
      const uScroll = gl.getUniformLocation(prog, "scroll");
      const uRes = gl.getUniformLocation(prog, "res");
      const uM = gl.getUniformLocation(prog, "m");

      el.appendChild(canvas);
      const compact = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
      // The shader is smooth, so a lower internal resolution looks the same and costs far less.
      const scale = compact ? 0.6 : Math.min(window.devicePixelRatio || 1, 1.5) * 0.75;
      const resize = () => {
        canvas.width = Math.max(1, Math.round(el.clientWidth * scale));
        canvas.height = Math.max(1, Math.round(el.clientHeight * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = e.clientX / window.innerWidth;
        mouse.ty = 1 - e.clientY / window.innerHeight;
      };
      if (!compact) window.addEventListener("pointermove", onMove, { passive: true });

      // Start a little way into the loop, at a rich fold.
      let time = 40;
      let prev = performance.now();
      let last = 0;
      let frame = 0;
      const draw = (now: number) => {
        const dt = Math.min((now - prev) / 1000, 0.05);
        prev = now;
        mouse.x += (mouse.tx - mouse.x) * 0.04;
        mouse.y += (mouse.ty - mouse.y) * 0.04;
        time += dt;
        const s = Math.min(window.scrollY / (el.clientHeight || 1), 1);
        gl.uniform1f(uT, time);
        gl.uniform1f(uScroll, s);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uM, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      const loop = (now: number) => {
        frame = requestAnimationFrame(loop);
        if (!visible || document.hidden) {
          prev = now;
          return;
        }
        if (now - last < (compact ? 1000 / 30 : 1000 / 60) - 1) return;
        last = now;
        draw(now);
      };

      draw(performance.now());
      el.dataset.ready = "true";
      if (!prefersReducedMotion()) frame = requestAnimationFrame(loop);

      dispose = () => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        canvas.remove();
      };
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <div ref={host} className="silk" aria-hidden="true">
      <div className="silk-fallback" />
    </div>
  );
}
