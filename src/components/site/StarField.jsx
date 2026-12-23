import { useEffect, useRef } from "react";

const LINK = 130; // px: how close a star must be to the pointer to be joined up

// Night sky. Stars twinkle slowly, and moving a mouse across them draws a
// constellation from the nearest few. It only runs while on screen.
const StarField = ({ className }) => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let stars = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = still ? 0.75 : 0.6 + 0.4 * Math.sin(time * s.speed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.warm ? "#ffd9a0" : "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const near = stars
        .filter((s) => Math.hypot(s.x - pointer.x, s.y - pointer.y) < LINK)
        .sort((a, b) => a.x - b.x);
      ctx.strokeStyle = "#ffd9a0";
      ctx.lineWidth = 1;
      for (let i = 1; i < near.length; i++) {
        const mid = Math.hypot(
          (near[i].x + near[i - 1].x) / 2 - pointer.x,
          (near[i].y + near[i - 1].y) / 2 - pointer.y
        );
        ctx.globalAlpha = 0.7 * Math.max(0, 1 - mid / LINK);
        ctx.beginPath();
        ctx.moveTo(near[i - 1].x, near[i - 1].y);
        ctx.lineTo(near[i].x, near[i].y);
        ctx.stroke();
      }
    };

    const loop = (time) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: Math.min(320, (width * height) / 5200) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.5 + Math.random() ** 3 * 1.7,
        alpha: 0.35 + Math.random() * 0.65,
        speed: 0.0004 + Math.random() * 0.0012,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() < 0.18,
      }));
      draw(0);
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(host);
    const views = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    views.observe(canvas);
    if (!still) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};

export default StarField;
