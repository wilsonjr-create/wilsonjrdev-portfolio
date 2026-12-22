"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { projects, type Language } from "./content";

type Project = (typeof projects)[number];
type Device = "desktop" | "tablet" | "phone";

const deviceCopy = {
  en: { bankNote: "Actual captures from the local banking sandbox, with synthetic funds only.", bankDemo: "Local banking sandbox", desktop: "Desktop", tablet: "Tablet", phone: "Mobile", desktopView: "Desktop view", logisticsNote: "Tablet and mobile: original app in a local simulation with fictional delivery data.", comandoNote: "Actual desktop, tablet and mobile views from the isolated public demo.", comandoDashboard: "Overview · anonymized demo", localDemo: "localhost:13010 · local demo" },
  pt: { bankNote: "Capturas reais do ambiente bancário local, somente com fundos fictícios.", bankDemo: "Simulação bancária local", desktop: "Desktop", tablet: "Tablet", phone: "Celular", desktopView: "Tela desktop", logisticsNote: "Tablet e celular: aplicativo original em simulação local com dados fictícios de entregas.", comandoNote: "Capturas reais em desktop, tablet e celular da demo pública isolada.", comandoDashboard: "Visão geral · demo anonimizada", localDemo: "localhost:13010 · demo local" },
  es: { bankNote: "Capturas reales de la simulación bancaria local, solo con fondos ficticios.", bankDemo: "Simulación bancaria local", desktop: "Escritorio", tablet: "Tableta", phone: "Móvil", desktopView: "Vista de escritorio", logisticsNote: "Tableta y móvil: aplicación original en simulación local con datos ficticios de entregas.", comandoNote: "Capturas reales de escritorio, tableta y móvil de la demo pública aislada.", comandoDashboard: "Vista general · demo anonimizada", localDemo: "localhost:13010 · demo local" },
};

export default function ProjectGallery({ project, labels, expand, close, language }: {
  project: Project;
  labels: string[];
  expand: string;
  close: string;
  language: Language;
}) {
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState<Device>("desktop");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const t = deviceCopy[language];
  const isBank = project.id === "wj-bank";
  const isLogistics = project.id === "wj-logistics";

  const images: Record<Device, string> = {
    desktop: project.pictures[active],
    tablet: project.devicePreviews.tablet,
    phone: project.devicePreviews.phone,
  };
  const labelsForDevice: Record<Device, string> = {
    desktop: labels[active],
    tablet: isBank ? labels[0] : isLogistics ? labels[1] : t.comandoDashboard,
    phone: isBank || isLogistics ? labels[0] : t.comandoDashboard,
  };
  const open = (selected: Device, button: HTMLButtonElement) => {
    trigger.current = button;
    setDevice(selected);
    dialog.current?.showModal();
  };
  const name = (selected: Device) => `${project.name} — ${t[selected]} · ${labelsForDevice[selected]}`;
  return (
    <div className={`project-gallery device-gallery${isBank ? " bank-gallery" : isLogistics ? "" : " comando-gallery"}`}>
      <div className="device-stage">
        <button type="button" className="device desktop-device" aria-label={`${expand}: ${name("desktop")}`} onClick={event => open("desktop", event.currentTarget)}>
          <div className="device-browser-bar" aria-hidden="true">
            <div className="window-dots"><i /><i /><i /></div>
            <span>{project.live ? new URL(project.live).hostname : isBank ? t.bankDemo : t.localDemo}</span>
            <span className="device-browser-expand">⤢</span>
          </div>
          <div className="device-desktop-screen">
            <Image src={images.desktop} alt={name("desktop")} fill sizes="(max-width: 760px) 90vw, 68vw" unoptimized />
          </div>
        </button>
        <button type="button" className="device tablet-device" aria-label={`${expand}: ${name("tablet")}`} onClick={event => open("tablet", event.currentTarget)}>
          <span className="device-tablet-camera" aria-hidden="true" />
          <div className="device-tablet-screen">
            <Image src={images.tablet} alt={name("tablet")} fill sizes="(max-width: 760px) 48vw, 26vw" unoptimized />
          </div>
          <span className="device-hover-expand" aria-hidden="true">⤢</span>
        </button>
        <button type="button" className="device phone-device" aria-label={`${expand}: ${name("phone")}`} onClick={event => open("phone", event.currentTarget)}>
          <span className="device-phone-camera" aria-hidden="true" />
          <div className="device-phone-screen">
            <Image src={images.phone} alt={name("phone")} fill sizes="(max-width: 760px) 32vw, 15vw" unoptimized />
          </div>
          <span className="device-hover-expand" aria-hidden="true">⤢</span>
        </button>
      </div>
      <div className="device-gallery-footer">
        <div className="gallery-tabs" aria-label={t.desktopView}>
          <span className="gallery-tabs-label">{t.desktopView}</span>
          {labels.length === 1 ? <span className="gallery-tab selected">{labels[0]}</span> : labels.map((label, i) => (
            <button key={project.pictures[i]} type="button" className={i === active ? "gallery-tab selected" : "gallery-tab"} aria-pressed={i === active} onClick={() => setActive(i)}>
              {label}
            </button>
          ))}
        </div>
        <p className="device-preview-note">{isBank ? t.bankNote : isLogistics ? t.logisticsNote : t.comandoNote}</p>
      </div>
      <dialog ref={dialog} className="image-dialog device-dialog" onClose={() => trigger.current?.focus()} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="dialog-inner">
          <div className="dialog-heading">
            <strong>{name(device)}</strong>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={close}>×</button>
          </div>
          <Image src={images[device]} alt={name(device)} width={(isBank || isLogistics) ? (device === "phone" ? 390 : device === "tablet" ? 820 : 1440) : (device === "phone" ? 377 : device === "tablet" ? 565 : 1904)} height={(isBank || isLogistics) ? (device === "phone" ? 844 : device === "tablet" ? 1180 : 900) : (device === "phone" ? 817 : device === "tablet" ? 813 : 909)} unoptimized />
        </div>
      </dialog>
    </div>
  );
}
