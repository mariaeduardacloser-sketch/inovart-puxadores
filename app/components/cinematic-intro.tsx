"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function CinematicIntro() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(false);
      return;
    }
    const timers = [
      window.setTimeout(() => setPhase(1), 1500),
      window.setTimeout(() => setPhase(2), 3600),
      window.setTimeout(() => setPhase(3), 5700),
      window.setTimeout(() => setVisible(false), 9800),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, []);

  if (!visible) return null;

  return (
    <section className={`cinematic-intro phase-${phase}`} aria-label="Apresentação Inovart">
      <div className="intro-grain" />
      <div className="intro-topline"><span>INOVART®</span><span>PUXADORES & FERRAGENS</span></div>
      <div className="intro-scene">
        <div className="intro-halo" />
        <div className="intro-door-frame">
          <div className="intro-door">
            <div className="intro-door-inset" />
            <div className="intro-door-handle"><i /><b /></div>
            <div className="intro-door-edge" />
          </div>
          <div className="intro-floor-shadow" />
        </div>
        <div className="intro-macro">
          <span>O VALOR ESTÁ NO TOQUE</span>
          <b>Forma. Matéria. Precisão.</b>
        </div>
      </div>
      <div className="intro-copy">
        <span className="intro-overline">DESIGN QUE SE SENTE NOS DETALHES</span>
        <h2>Bem-vindo ao<br /><em>universo Inovart.</em></h2>
        <p>Onde cada detalhe transforma ambientes.</p>
        <a href="#colecoes" onClick={() => setVisible(false)}>ENTRAR NA INOVART <ArrowUpRight size={15} /></a>
      </div>
      <div className="intro-footer"><span>DESIGN • ARQUITETURA • DETALHES</span><button onClick={() => setVisible(false)}>PULAR INTRO <ArrowDown size={13} /></button></div>
    </section>
  );
}
