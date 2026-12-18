"use client";

import { useEffect, useRef } from "react";
import type { Language } from "./content";

const technologies = [
  ["Java", "java"], ["Spring Boot", "spring"], ["TypeScript", "typescript"],
  ["React", "react"], ["Next.js", "nextjs"], ["PostgreSQL", "postgresql"],
  ["Docker", "docker"], ["JavaScript", "javascript"], ["Node.js", "nodejs"],
  ["Supabase", "supabase"], ["Tailwind CSS", "tailwindcss"], ["Git", "git"],
  ["Python", "python"], ["Prometheus", "prometheus"], ["Grafana", "grafana"],
  ["HTML5", "html5"], ["CSS3", "css3"],
] as const;

const labels = {
  en: { title: "Core technologies", browse: "Browse technologies with the left and right arrow keys" },
  pt: { title: "Principais tecnologias", browse: "Explore as tecnologias com as setas esquerda e direita" },
  es: { title: "Tecnologías principales", browse: "Explora las tecnologías con las flechas izquierda y derecha" },
};

const SPEED = 34;
const wrap = (value: number, width: number) => width > 0 ? ((value % width) + width) % width : 0;

export function TechnologyIcon({ name }: { name: string }) {
  const id = technologies.find(([label]) => label === name)?.[1];
  if (!id) return null;
  return (
    <svg className="technology-icon" viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <use href={`/images/technologies.svg#${id}`} width="24" height="24" />
    </svg>
  );
}

function TechnologyList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="technology-list" aria-hidden={duplicate || undefined}>
      {technologies.map(([name]) => (
        <li className="technology-chip" key={name}><TechnologyIcon name={name} /><span>{name}</span></li>
      ))}
    </ul>
  );
}

export default function TechnologyStrip({ language }: { language: Language }) {
  const t = labels[language];
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const list = track?.firstElementChild as HTMLElement | null;
    if (!viewport || !track || !list) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let width = 0;
    let raf = 0;
    let lastTime = 0;
    let visible = false;
    let hovered = finePointer.matches && viewport.matches(":hover");
    let focused = viewport === document.activeElement;
    let dragging = false;
    let pointerId = -1;
    let dragStart = 0;
    let dragOffset = 0;

    const render = () => {
      offsetRef.current = wrap(offsetRef.current, width);
      track.style.transform = motion.matches ? "none" : `translate3d(${-offsetRef.current}px, 0, 0)`;
    };
    const canAnimate = () => visible && !document.hidden && !hovered && !focused && !dragging && !motion.matches && width > 0;
    const tick = (now: number) => {
      raf = 0;
      if (!canAnimate()) return;
      const dt = lastTime ? Math.min(now - lastTime, 50) : 0;
      lastTime = now;
      offsetRef.current += SPEED * dt / 1000;
      render();
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      if (canAnimate()) {
        if (!raf) { lastTime = 0; raf = requestAnimationFrame(tick); }
      } else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    const measure = () => {
      width = list.getBoundingClientRect().width;
      render();
      sync();
    };
    const onEnter = (event: PointerEvent) => { if (event.pointerType === "mouse") { hovered = true; sync(); } };
    const onLeave = (event: PointerEvent) => { if (event.pointerType === "mouse") { hovered = false; sync(); } };
    const onFocus = () => { focused = true; sync(); };
    const onBlur = () => { focused = false; sync(); };
    const onDown = (event: PointerEvent) => {
      if (motion.matches || !event.isPrimary || event.button !== 0) return;
      if (event.pointerType === "mouse") event.preventDefault();
      dragging = true;
      pointerId = event.pointerId;
      dragStart = event.clientX;
      dragOffset = offsetRef.current;
      viewport.setPointerCapture(pointerId);
      viewport.dataset.dragging = "true";
      sync();
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging || pointerId !== event.pointerId) return;
      offsetRef.current = dragOffset + dragStart - event.clientX;
      render();
    };
    const onUp = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return;
      dragging = false;
      pointerId = -1;
      delete viewport.dataset.dragging;
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
      sync();
    };
    const onKey = (event: KeyboardEvent) => {
      if (motion.matches || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const step = Math.max(120, viewport.clientWidth * .45);
      if (event.key === "Home") offsetRef.current = 0;
      else if (event.key === "End") offsetRef.current = Math.max(0, width - viewport.clientWidth);
      else offsetRef.current += event.key === "ArrowRight" ? step : -step;
      render();
    };
    const onMotionChange = () => { if (motion.matches) offsetRef.current = 0; measure(); };

    const resize = new ResizeObserver(measure);
    resize.observe(list);
    resize.observe(viewport);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    intersection.observe(viewport);
    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);
    viewport.addEventListener("lostpointercapture", onUp);
    viewport.addEventListener("focus", onFocus);
    viewport.addEventListener("blur", onBlur);
    viewport.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", onMotionChange);
    measure();

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      intersection.disconnect();
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("lostpointercapture", onUp);
      viewport.removeEventListener("focus", onFocus);
      viewport.removeEventListener("blur", onBlur);
      viewport.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", onMotionChange);
      if (pointerId !== -1 && viewport.hasPointerCapture(pointerId)) viewport.releasePointerCapture(pointerId);
      delete viewport.dataset.dragging;
    };
  }, []);

  return (
    <div className="technology-strip shell" role="region" aria-label={t.title}>
      <div className="technology-viewport" ref={viewportRef} tabIndex={0} role="group" aria-label={t.browse}>
        <div className="technology-track" ref={trackRef}>
          <TechnologyList />
          <TechnologyList duplicate />
        </div>
      </div>
    </div>
  );
}
