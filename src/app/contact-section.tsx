"use client";

import { useEffect, useRef, useState } from "react";
import { copy, type Language } from "./content";

const email = "fluwnense45@gmail.com";

const content = {
  en: { title: "Let’s talk.", availability: "Open to software engineering opportunities", emailAction: "Send an email", copy: "Copy email", copied: "Email copied", manual: "Select and copy the email above", linkedIn: "Professional profile", whatsapp: "Direct message", github: "Source code and repositories", back: "Back to top", description: "Available for full-stack, backend and frontend roles. Open to remote work and international relocation." },
  pt: { title: "Vamos conversar.", availability: "Disponível para oportunidades em tecnologia", emailAction: "Enviar e-mail", copy: "Copiar e-mail", copied: "E-mail copiado", manual: "Selecione e copie o e-mail acima", linkedIn: "Perfil profissional", whatsapp: "Mensagem direta", github: "Código-fonte e repositórios", back: "Voltar ao topo", description: "Disponível para vagas full stack, backend e frontend, trabalho remoto e mudança para o exterior." },
  es: { title: "Hablemos.", availability: "Disponible para oportunidades tecnológicas", emailAction: "Enviar correo", copy: "Copiar correo", copied: "Correo copiado", manual: "Selecciona y copia el correo de arriba", linkedIn: "Perfil profesional", whatsapp: "Mensaje directo", github: "Código fuente y repositorios", back: "Volver arriba", description: "Disponible para puestos full stack, backend y frontend, trabajo remoto y traslado internacional." },
};

type IconName = "mail" | "copy" | "check" | "linkedin" | "whatsapp" | "github" | "arrow";

function ContactIcon({ name }: { name: IconName }) {
  if (name === "github") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .7 2.62.5 3.26.38.1-.73.4-1.23.72-1.51-2.5-.29-5.13-1.25-5.13-5.54 0-1.22.43-2.22 1.15-3-.12-.29-.5-1.43.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.53.23 2.67.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.63 5.25-5.14 5.53.4.35.76 1.04.76 2.1v3.16c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>;
  if (name === "linkedin") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.1 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Zm-1.9 6H7v11.4H3.2V9.5Zm6 0h3.6v1.56h.05c.5-.95 1.72-1.95 3.55-1.95 3.8 0 4.5 2.5 4.5 5.75v6.04h-3.76v-5.36c0-1.28-.03-2.94-1.79-2.94-1.79 0-2.06 1.4-2.06 2.85v5.45H9.2V9.5Z"/></svg>;
  const paths: Record<Exclude<IconName,"github"|"linkedin">, React.ReactNode> = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    whatsapp: <><path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.4-1.3A9 9 0 1 0 12 3Z"/><path d="M8 8c.3-.5.7-.6 1-.1l1.2 2c.2.4 0 .7-.4 1 .5 1.3 1.6 2.3 2.9 2.9.3-.4.6-.6 1-.4l2 .9c.5.3.5.8.1 1.3-.8 1.2-2.8.7-4.8-.7-2.4-1.7-4.6-5.2-3-6.9Z"/></>,
    arrow: <path d="M7 17 17 7M7 7h10v10"/>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function ContactSection({ language }: { language: Language }) {
  const t = content[language];
  const [status, setStatus] = useState<"idle"|"copied"|"manual">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      const selection = window.getSelection();
      if (selection && emailRef.current) {
        const range = document.createRange();
        range.selectNodeContents(emailRef.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setStatus("manual");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 3500);
  };
  const methods = [
    { name: "LinkedIn", detail: t.linkedIn, value: "linkedin.com/in/wilsonjr99", href: "https://www.linkedin.com/in/wilsonjr99/", icon: "linkedin" },
    { name: "WhatsApp", detail: t.whatsapp, value: "+55 61 99959-3358", href: "https://wa.me/5561999593358", icon: "whatsapp" },
    { name: "GitHub", detail: t.github, value: "github.com/wilsonjr-create", href: "https://github.com/wilsonjr-create", icon: "github" },
  ] as const;

  return (
    <footer id="contact">
      <div className="shell footer-shell">
        <div className="contact-intro">
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>
        <div className="contact-grid">
          <section className="contact-email">
            <div className="contact-availability"><span className="status-light"/>{t.availability}</div>
            <div className="contact-email-content">
              <div className="contact-method-icon mail-icon"><ContactIcon name="mail"/></div>
              <div className="contact-address">
                <span>E-mail</span>
                <a ref={emailRef} href={`mailto:${email}`}>{email}</a>
              </div>
            </div>
            <div className="contact-email-actions">
              <a className="button primary" href={`mailto:${email}`}>{t.emailAction}<ContactIcon name="arrow"/></a>
              <button type="button" className="button secondary copy-email" onClick={copyEmail}><ContactIcon name={status === "copied" ? "check" : "copy"}/>{status === "copied" ? t.copied : t.copy}</button>
            </div>
            <p role="status" className="contact-copy-status">{status === "manual" ? t.manual : status === "copied" ? t.copied : ""}</p>
          </section>
          <div className="contact-methods">
            {methods.map(method => (
              <a className={`contact-method method-${method.icon}`} key={method.name} href={method.href} target="_blank" rel="noopener noreferrer">
                <div className="contact-method-icon"><ContactIcon name={method.icon}/></div>
                <div className="contact-method-main">
                  <strong>{method.name}</strong>
                  <span>{method.detail}</span>
                </div>
                <span className="contact-method-value">{method.value}</span>
                <span className="contact-method-arrow"><ContactIcon name="arrow"/></span>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-row">
          <a href="#top" className="footer-brand"><span className="brand-logo">WJ<span>.</span></span><span>© 2026 Wilson Wanderley<br />{copy[language].footer}</span></a>
          <a className="footer-top-link" href="#top">{t.back}<span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
