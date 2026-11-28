"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";

const footage = "https://videos.pexels.com/video-files/2108274/2108274-hd_1920_1080_25fps.mp4";

export default function CinematicIntro() {
  const [visible, setVisible] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 10500);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <section className="cinematic-intro cinematic-footage" aria-label="Apresentação Inovart">
      <video className="intro-video" autoPlay muted={muted} playsInline preload="auto" onEnded={() => setVisible(false)}>
        <source src={footage} type="video/mp4" />
      </video>
      <div className="intro-video-shade" />
      <div className="intro-video-top"><span>INOVART®</span><span>PUXADORES & FERRAGENS</span></div>
      <div className="intro-video-copy">
        <span>O DESIGN COMEÇA NO DETALHE</span>
        <h2>O toque que<br /><em>transforma espaços.</em></h2>
        <p>Uma experiência feita para olhar de perto.</p>
        <a href="#colecoes" onClick={() => setVisible(false)}>EXPLORAR COLEÇÕES <ArrowUpRight size={15} /></a>
      </div>
      <div className="intro-video-controls">
        <button onClick={() => setMuted(value => !value)} aria-label={muted ? "Ativar som" : "Silenciar"}>
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <button onClick={() => setVisible(false)}>PULAR INTRO <ArrowUpRight size={13} /></button>
      </div>
    </section>
  );
}
