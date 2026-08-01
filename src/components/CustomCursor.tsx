import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = e.target as HTMLElement | null;
      setActive(!!el?.closest("a, button, [role='button'], input, textarea"));
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div
        className="absolute rounded-full bg-primary transition-[width,height,opacity] duration-200"
        style={{
          left: pos.x,
          top: pos.y,
          width: active ? 10 : 6,
          height: active ? 10 : 6,
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="absolute rounded-full border border-primary/50 transition-[width,height,opacity] duration-300 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: active ? 46 : 28,
          height: active ? 46 : 28,
          opacity: active ? 1 : 0.6,
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
}
