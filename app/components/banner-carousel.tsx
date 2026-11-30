"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./banner-carousel.module.css";

const slides = [
  { id: "banner1", kind: "image" as const, src: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/WhatsApp%20Image%202026-11-27%20at%2014.39.51.jpeg", alt: "O detalhe que transforma seus móveis — puxadores dourados e prateados Inovart", label: "O detalhe que transforma seus móveis" },
  { id: "banner2", kind: "image" as const, src: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner2.png", alt: "Banner promocional Inovart — condições especiais", label: "Condições especiais" },
  { id: "banner3", kind: "image" as const, src: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner3.png", alt: "Banner institucional Inovart — compra segura e entrega rápida para todo o Brasil", label: "Confiança em cada compra" },
];

export default function BannerCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 4000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const previous = () => setActive((current) => (current - 1 + slides.length) % slides.length);
  const next = () => setActive((current) => (current + 1) % slides.length);

  return (
    <section className={styles.carousel} aria-label="Destaques da Inovart"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className={styles.track} aria-live="off">
        {slides.map((slide, index) => (
          <article key={slide.id} className={`${styles.slide} ${slide.kind === "brand" ? styles.originalHeroSlide : ""} ${index === active ? styles.active : ""}`}
            aria-hidden={index !== active}>
            {slide.kind === "image" ? (
              <img className={styles.bannerImage} src={slide.src} alt={slide.alt} />
            ) : (
              <section className="hero">
                <div className="hero-copy">
                  <div className="eyebrow"><span /> DESIGN • ARQUITETURA • DETALHES</div>
                  <h1>O extraordinário<br />mora nos <em>detalhes.</em></h1>
                  <p>Um encontro entre forma, matéria e função. Descubra ferragens que dão personalidade aos espaços.</p>
                  <a className="primary-link" href="#colecoes">EXPLORE A INOVART <ArrowUpRight size={16} /></a>
                  <div className="hero-foot">
                    <span>01 — 04</span>
                    <span className="scroll-hint"><ArrowDown size={14} /> ROLE PARA DESCOBRIR</span>
                  </div>
                </div>
                <div className="hero-visual">
                  <div className="hero-orbit orbit-one" />
                  <div className="hero-orbit orbit-two" />
                  <div className="hero-door">
                    <div className="door-panel" />
                    <div className="door-handle"><span /></div>
                    <div className="door-shadow" />
                  </div>
                  <div className="visual-caption">
                    <span>FORMA & FUNÇÃO</span>
                    <b>Uma nova perspectiva<br />para cada ambiente.</b>
                  </div>
                  <div className="visual-index">I / 2026</div>
                </div>
                <div className="hero-bottom-line" />
              </section>
            )}
          </article>
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={previous} aria-label="Banner anterior"><ArrowLeft size={17} /></button>
        <div className={styles.dots} role="group" aria-label="Escolher banner">
          {slides.map((slide, index) => <button key={slide.id} type="button" aria-label={`Ir para ${slide.label}`}
            aria-current={index === active ? "true" : undefined} className={index === active ? styles.dotActive : ""}
            onClick={() => setActive(index)} />)}
        </div>
        <span className={styles.counter}>0{active + 1} <i>/</i> 0{slides.length}</span>
        <button type="button" onClick={next} aria-label="Próximo banner"><ArrowRight size={17} /></button>
      </div>
    </section>
  );
}
