import { useEffect, useRef } from 'react';

const COLORS = ['#f6d67a', '#ffb347', '#ff7f6e', '#f7a8c4', '#7fe0b8', '#fff6dc'];
const LAUNCH_FOR = 10; // seconds of fireworks, then the sky goes quiet
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const rand = (a, b) => a + Math.random() * (b - a);

// Fireworks, confetti and drifting golden petals. Stops by itself, and pauses off screen.
// fireworks={false} gives one toss of confetti and petals only.
export default function Celebration({ fireworks = true }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let clock = fireworks ? 0 : LAUNCH_FOR;
    let nextRocket = 0.5;
    let finale = !fireworks;
    let visible = true;
    let rockets = [];
    let sparks = [];
    let bits = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launch = (x = rand(w * (w > 760 && Math.random() < 0.75 ? 0.5 : 0.08), w * 0.95)) => {
      const top = Math.min(h, 620) * rand(0.1, 0.42);
      const from = Math.min(h, 760);
      rockets.push({ x, y: from, top, from, t: 0, life: rand(0.7, 1), color: pick(COLORS) });
    };

    const burst = (x, y, color) => {
      const count = w < 600 ? 56 : 110;
      const power = rand(240, 430) * (w < 600 ? 0.6 : 1);
      const second = pick(COLORS);
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2;
        const speed = power * (i % 2 ? 1 : 0.6) * rand(0.9, 1.08);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          t: 0,
          life: rand(1.1, 1.8),
          color: i % 2 ? color : second,
        });
      }
    };

    // Confetti thrown in from both sides
    const throwConfetti = () => {
      const count = w < 600 ? 34 : 70;
      for (let i = 0; i < count; i += 1) {
        const side = i % 2 ? 1 : -1;
        bits.push({
          x: side < 0 ? -10 : w + 10,
          y: Math.min(h, 700) * rand(0.35, 0.7),
          vx: -side * rand(0.15, 0.75) * Math.max(w, 420),
          vy: rand(-520, -180),
          size: rand(6, 11),
          spin: rand(0, 6),
          vs: rand(-7, 7),
          color: pick(COLORS),
          petal: false,
        });
      }
    };

    const dropPetals = () => {
      const count = w < 600 ? 14 : 30;
      for (let i = 0; i < count; i += 1) {
        bits.push({
          x: rand(0, w),
          y: rand(-h * 0.9, -10),
          vx: rand(-18, 26),
          vy: rand(45, 80),
          size: rand(8, 13),
          spin: rand(0, 6),
          vs: rand(-1.6, 1.6),
          color: pick(['#f6d67a', '#f2c14e', '#ffe39a']),
          petal: true,
        });
      }
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.04);
      last = now;
      clock += dt;
      ctx.clearRect(0, 0, w, h);

      if (clock > nextRocket && clock < LAUNCH_FOR) {
        launch();
        nextRocket = clock + rand(0.45, 0.95);
      }
      if (!finale && clock > LAUNCH_FOR) {
        finale = true;
        [0.12, 0.3, 0.5, 0.7, 0.88].forEach((x) => launch(w * x));
        throwConfetti();
      }

      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      rockets = rockets.filter((r) => {
        r.t += dt;
        const p = Math.min(r.t / r.life, 1);
        const y = r.from + (r.top - r.from) * (1 - (1 - p) ** 2);
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(r.x, y);
        ctx.lineTo(r.x, y + 26 * (1 - p) + 4);
        ctx.stroke();
        if (p === 1) burst(r.x, y, r.color);
        return p < 1;
      });
      sparks = sparks.filter((s) => {
        s.t += dt;
        const drag = Math.exp(-1.7 * dt);
        s.vx *= drag;
        s.vy = s.vy * drag + 60 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const fade = 1 - s.t / s.life;
        if (fade <= 0) return false;
        ctx.globalAlpha = fade;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.07, s.y - s.vy * 0.07);
        ctx.stroke();
        return true;
      });

      ctx.globalCompositeOperation = 'source-over';
      bits = bits.filter((b) => {
        if (!b.petal) {
          b.vx *= Math.exp(-1.3 * dt);
          b.vy = Math.min(b.vy + 420 * dt, 150);
        }
        b.spin += b.vs * dt;
        b.x += (b.vx + Math.sin(b.spin) * 22) * dt;
        b.y += b.vy * dt;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.spin);
        ctx.globalAlpha = b.petal ? 0.85 : 1;
        ctx.fillStyle = b.color;
        if (b.petal) {
          ctx.beginPath();
          ctx.ellipse(0, 0, b.size, b.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.scale(1, Math.cos(b.spin * 1.7));
          ctx.fillRect(-b.size / 2, -b.size / 3, b.size, b.size * 0.66);
        }
        ctx.restore();
        return b.y < h + 20;
      });
      ctx.globalAlpha = 1;

      if (visible && (clock < LAUNCH_FOR + 1 || rockets.length || sparks.length || bits.length)) {
        raf = requestAnimationFrame(frame);
      }
    };

    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    resize();
    throwConfetti();
    dropPetals();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [fireworks]);

  return <canvas ref={ref} className="ny-canvas" aria-hidden="true" />;
}
