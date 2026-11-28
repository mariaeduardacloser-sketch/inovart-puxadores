"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function CinematicIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setVisible(false), reduced ? 6500 : 17800);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <section className="cinematic-intro intro-immersive" aria-label="Bem-vindo ao universo Inovart">
      <div className="intro-immersive-atmosphere" />
      <div className="intro-immersive-top">
        <span className="intro-immersive-mark">INOVART<span>®</span></span>
        <span>PUXADORES · DOBRADIÇAS · FERRAGENS</span>
      </div>

      <div className="intro-immersive-camera">
        <div className="intro-immersive-light" />
        <div className="intro-immersive-doorway">
          <div className="intro-immersive-room">
            <div className="intro-room-wall" />
            <div className="intro-room-light" />
            <div className="intro-room-floor" />
          </div>
          <div className="intro-immersive-door">
            <div className="intro-door-border" />
            <div className="intro-door-panel intro-door-panel-one" />
            <div className="intro-door-panel intro-door-panel-two" />
            <div className="intro-door-handle-set">
              <span className="intro-handle intro-handle-black" />
              <span className="intro-handle intro-handle-gold" />
              <span className="intro-handle intro-handle-chrome" />
              <span className="intro-handle intro-handle-classic" />
            </div>
            <div className="intro-door-keyhole" />
          </div>
          <div className="intro-door-floor-shadow" />
        </div>
      </div>

      <div className="intro-immersive-copy">
        <span className="intro-immersive-kicker">DESIGN · PERSONALIDADE · DETALHES</span>
        <h1>Bem-vindo ao<br /><em>universo Inovart.</em></h1>
        <p>Onde cada detalhe transforma ambientes.</p>
        <span className="intro-immersive-description">Puxadores, dobradiças e ferragens para dar vida aos seus projetos.</span>
        <a href="#colecoes" onClick={() => setVisible(false)}>ENTRAR NA INOVART <ArrowUpRight size={15} /></a>
      </div>

      <div className="intro-immersive-bottom">
        <span>UMA NOVA PERSPECTIVA PARA CADA AMBIENTE</span>
        <button onClick={() => setVisible(false)}>PULAR ABERTURA <ArrowUpRight size={13} /></button>
      </div>
    </section>
  );
}
