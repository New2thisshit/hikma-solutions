"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import type { LayerName } from "@/lib/astrolabe";

const ORDER: LayerName[] = ["rule", "rete", "plate", "mater"];
const RAD = Math.PI / 180;
const DAY = { tiltX: -0.1, tiltY: -0.22 };
const NIGHT = { tiltX: 0.22, tiltY: -0.95 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Box = { x: number; y: number; size: number };

/**
 * The home page's two opening screens. Scrolling from the first to the second
 * takes the astrolabe apart and brings the night in. The 3D view lines itself
 * up with the still pictures, so all positioning lives in the CSS.
 */
export default function Stage({ day, night, layers }: { day: ReactNode; night: ReactNode; layers: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dayScene = useRef<HTMLElement>(null);
  const nightScene = useRef<HTMLElement>(null);
  const grab = useRef<HTMLDivElement>(null);
  const leaders = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      const [THREE, { createAstrolabe }, { siderealDegrees }] = await Promise.all([
        import("three"),
        import("@/lib/astrolabe"),
        import("@/lib/sky"),
      ]);
      const css = getComputedStyle(document.documentElement);
      const latin = css.getPropertyValue("--font-display").split(",")[0].trim();
      const arabic = css.getPropertyValue("--font-arabic").split(",")[0].trim();
      await Promise.all([document.fonts.load(`600 40px ${latin}`), document.fonts.load(`500 40px ${arabic}`, "حكمة")]);
      if (cancelled || !stage.current || !canvas.current) return;

      const root = stage.current;
      const el = canvas.current;
      const small = window.innerWidth < 992;
      const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
      let ratio = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(ratio);
      const astrolabe = createAstrolabe(renderer, { latin, arabic }, {
        shadowSize: small ? 1024 : 2048,
        textureSize: small ? 1024 : 2048,
      });

      let width = 0;
      let height = 0;
      let from: Box = { x: 0, y: 0, size: 1 };
      let to: Box = from;
      const measure = () => {
        width = el.clientWidth;
        height = el.clientHeight;
        renderer.setSize(width, height, false);
        const box = (scene: HTMLElement): Box => {
          const a = scene.querySelector(".scene__art")!.getBoundingClientRect();
          const s = scene.getBoundingClientRect();
          return { x: a.left - s.left, y: a.top - s.top, size: a.width };
        };
        from = box(dayScene.current!);
        to = box(nightScene.current!);
      };

      // Hang it slightly wound back, then let it settle on the sky as it is now.
      const now = siderealDegrees(new Date()) * RAD;
      let sky = now - 1.7;
      let target = now;
      let spin = 0;
      let dragging = false;
      let px = 0;
      let py = 0;
      let tx = 0;
      let ty = 0;
      let progress = -1;
      let frame = 0;
      let visible = true;
      let previous = 0;
      let slow = 0;
      const point = new THREE.Vector3();

      const drawLeaders = () => {
        const svg = leaders.current;
        if (!svg || getComputedStyle(svg).display === "none") return;
        const items = nightScene.current!.querySelectorAll<HTMLElement>(".layers li");
        const s = nightScene.current!.getBoundingClientRect();
        const view = el.getBoundingClientRect();
        ORDER.forEach((name, i) => {
          astrolabe.anchor(name, point);
          const x = (point.x * 0.5 + 0.5) * width + view.left - s.left;
          const y = (-point.y * 0.5 + 0.5) * height + view.top - s.top;
          const label = items[i].getBoundingClientRect();
          const lx = label.left - s.left;
          const ly = label.top - s.top;
          const bend = ly - 22 - (ORDER.length - 1 - i) * 10;
          svg.children[i * 2].setAttribute("points", `${x},${y} ${x},${bend} ${lx + 0.5},${bend} ${lx + 0.5},${ly}`);
          svg.children[i * 2 + 1].setAttribute("cx", String(x));
          svg.children[i * 2 + 1].setAttribute("cy", String(y));
        });
      };

      const draw = (time: number) => {
        frame = 0;
        const dt = Math.min(48, time - previous || 16);
        // A phone that struggles gets fewer pixels rather than fewer frames.
        if (previous && time - previous > 30 && time - previous < 400) slow++;
        else slow = Math.max(0, slow - 1);
        if (slow > 12 && ratio > 1) {
          ratio = 1;
          renderer.setPixelRatio(1);
          renderer.setSize(width, height, false);
        }
        previous = time;

        const raw = clamp(-root.getBoundingClientRect().top / (dayScene.current!.offsetHeight || 1));
        const t = smooth(clamp((raw - 0.08) / 0.84));
        const dark = smooth(clamp((raw - 0.3) / 0.4));
        const ease = 1 - Math.exp(-dt / 260);
        if (!dragging) {
          target += spin * dt;
          spin *= Math.exp(-dt / 420);
        }
        sky += (target - sky) * (dragging ? 0.6 : 1 - Math.exp(-dt / 480));
        tx += (px - tx) * ease;
        ty += (py - ty) * ease;

        const size = mix(from.size, to.size, t);
        astrolabe.camera.setViewOffset(size, size, -mix(from.x, to.x, t), -mix(from.y, to.y, t), width, height);
        astrolabe.setSky(sky);
        astrolabe.setPose({
          spread: t,
          night: dark,
          tiltX: mix(DAY.tiltX, NIGHT.tiltX, t) + ty * 0.1,
          tiltY: mix(DAY.tiltY, NIGHT.tiltY, t) + tx * 0.16,
        });
        renderer.render(astrolabe.scene, astrolabe.camera);
        if (progress !== raw) {
          progress = raw;
          root.style.setProperty("--n", dark.toFixed(3));
          root.style.setProperty("--lead", clamp((raw - 0.8) / 0.18).toFixed(3));
        }
        if (raw > 0.75) drawLeaders();

        const settled =
          Math.abs(target - sky) < 0.0004 && Math.abs(px - tx) < 0.002 && Math.abs(py - ty) < 0.002 && Math.abs(spin) < 1e-6;
        if (!settled) wake();
        else previous = 0;
      };
      const wake = () => {
        if (!frame && visible) frame = requestAnimationFrame(draw);
      };

      const onPointer = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        px = (e.clientX / width) * 2 - 1;
        py = (e.clientY / height) * 2 - 1;
        wake();
      };
      const handle = grab.current!;
      let last = 0;
      let lastTime = 0;
      const angle = (e: PointerEvent) => {
        const b = handle.getBoundingClientRect();
        return Math.atan2(-(e.clientY - b.top - b.height / 2), e.clientX - b.left - b.width / 2);
      };
      const down = (e: PointerEvent) => {
        handle.setPointerCapture(e.pointerId);
        dragging = true;
        spin = 0;
        target = sky;
        last = angle(e);
        lastTime = e.timeStamp;
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const a = angle(e);
        const step = Math.atan2(Math.sin(a - last), Math.cos(a - last));
        target += step;
        spin = step / Math.max(8, e.timeStamp - lastTime);
        last = a;
        lastTime = e.timeStamp;
        wake();
      };
      const up = (e: PointerEvent) => {
        if (e.timeStamp - lastTime > 90) spin = 0;
        dragging = false;
        wake();
      };
      handle.addEventListener("pointerdown", down);
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);

      const lost = (e: Event) => {
        e.preventDefault();
        root.dataset.live = "false";
      };
      el.addEventListener("webglcontextlost", lost);

      root.dataset.live = "true";
      measure();
      const resize = new ResizeObserver(() => {
        measure();
        progress = -1;
        wake();
      });
      resize.observe(root);
      resize.observe(el);
      const watch = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        previous = 0;
        wake();
      });
      watch.observe(root);
      window.addEventListener("scroll", wake, { passive: true });
      window.addEventListener("pointermove", onPointer, { passive: true });
      wake();

      stop = () => {
        cancelAnimationFrame(frame);
        visible = false;
        resize.disconnect();
        watch.disconnect();
        window.removeEventListener("scroll", wake);
        window.removeEventListener("pointermove", onPointer);
        handle.removeEventListener("pointerdown", down);
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
        el.removeEventListener("webglcontextlost", lost);
        astrolabe.dispose();
        renderer.dispose();
      };
    };

    // No WebGL, or a script that didn't load: the still pictures stay up.
    const timer = window.setTimeout(() => start().catch(() => {}), 60);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      stop();
    };
  }, []);

  return (
    <div className="stage" ref={stage}>
      <div className="stage__track" aria-hidden="true">
        <div className="stage__pin">
          <div className="sky" />
        </div>
      </div>
      <div className="stage__track stage__track--front" aria-hidden="true">
        <div className="stage__pin">
          <div className="sky" />
          <canvas ref={canvas} />
        </div>
      </div>
      <section className="scene scene--day" data-tone="day" ref={dayScene}>
        <Image className="scene__art" src="/art/day.webp" alt="" width={1500} height={1500} sizes="(min-width: 62rem) 82vw, 150vw" priority />
        <div className="scene__grab" ref={grab} aria-hidden="true" />
        <div className="wrap scene__in">{day}</div>
      </section>
      <section className="scene scene--night" data-tone="night" ref={nightScene}>
        <Image className="scene__art" src="/art/night.webp" alt="" width={1500} height={1500} sizes="(min-width: 62rem) 74vw, 128vw" />
        <svg className="leaders" ref={leaders} aria-hidden="true">
          {ORDER.flatMap((name) => [<polyline key={name} />, <circle key={`${name}-dot`} r="3.5" />])}
        </svg>
        <div className="wrap scene__in">
          <div className="apart">
            {night}
            {layers}
          </div>
        </div>
      </section>
    </div>
  );
}
