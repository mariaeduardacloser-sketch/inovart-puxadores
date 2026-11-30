"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./banner-carousel.module.css";

const slides = [
  {
    id: "banner1",
    desktopSrc: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner1-1920x700-dekstop.png",
    mobileSrc: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner1-750x500-mobile.png",
    alt: "Banner principal Inovart",
    label: "Destaque Inovart",
  },
  {
    id: "banner3",
    desktopSrc: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner3-1970x700-dekstop.png",
    mobileSrc: "https://raw.githubusercontent.com/mariaeduardacloser-sketch/inovart-puxadores/main/banner3-750x500-mobile.png",
    alt: "Segundo banner institucional Inovart",
    label: "Destaque institucional",
  },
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
          <article key={slide.id} className={`${styles.slide} ${index === active ? styles.active : ""}`}
            aria-hidden={index !== active}>
            <picture>
              <source media="(max-width: 768px)" srcSet={slide.mobileSrc} />
              <img className={styles.bannerImage} src={slide.desktopSrc} alt={slide.alt} />
            </picture>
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
