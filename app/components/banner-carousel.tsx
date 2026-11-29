"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./banner-carousel.module.css";

const slides = [
  { id: "brand", kind: "brand" as const, label: "Conheça a Inovart" },
  { id: "banner2", kind: "image" as const, src: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner2.png", alt: "Banner promocional Inovart — condições especiais", label: "Condições especiais" },
  { id: "banner3", kind: "image" as const, src: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner3.png", alt: "Banner institucional Inovart — compra segura e entrega rápida para todo o Brasil", label: "Confiança em cada compra" },
];

export default function BannerCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const previous = () => setActive((current) => (current - 1 + slides.length) % slides.length);
  const next = () => setActive((current) => (current + 1) % slides.length);

  return (
    <section className={styles.carousel} aria-label="Destaques da Inovart"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}>
      <div className={styles.track} aria-live="off">
        {slides.map((slide, index) => (
          <article key={slide.id} className={`${styles.slide} ${index === active ? styles.active : ""}`}
            aria-hidden={index !== active}>
            {slide.kind === "image" ? (
              <img className={styles.bannerImage} src={slide.src} alt={slide.alt} />
            ) : (
              <div className={styles.brandSlide}>
                <div className={styles.brandCopy}>
                  <span className={styles.eyebrow}><i /> DESIGN · ARQUITETURA · DETALHES</span>
                  <h1>O extraordinário<br />mora nos <em>detalhes.</em></h1>
                  <p>Um encontro entre forma, matéria e função. Descubra ferragens que dão personalidade aos espaços.</p>
                  <a href="#colecoes" className={styles.cta}>EXPLORE A INOVART <ArrowUpRight size={16} /></a>
                  <span className={styles.scroll}><ArrowDown size={13} /> ROLE PARA DESCOBRIR</span>
                </div>
                <div className={styles.visual} aria-hidden="true">
                  <div className={styles.orbitOne} /><div className={styles.orbitTwo} />
                  <div className={styles.door}><div className={styles.doorPanel}/><div className={styles.handle}/></div>
                  <div className={styles.caption}>FORMA & FUNÇÃO<strong>Uma nova perspectiva<br/>para cada ambiente.</strong></div>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={previous} aria-label="Banner anterior"><ArrowLeft size={17}/></button>
        <div className={styles.dots} role="group" aria-label="Escolher banner">
          {slides.map((slide, index) => <button key={slide.id} type="button" aria-label={`Ir para ${slide.label}`}
            aria-current={index === active ? "true" : undefined} className={index === active ? styles.dotActive : ""}
            onClick={() => setActive(index)} />)}
        </div>
        <span className={styles.counter}>0{active + 1} <i>/</i> 0{slides.length}</span>
        <button type="button" onClick={next} aria-label="Próximo banner"><ArrowRight size={17}/></button>
      </div>
    </section>
  );
}
