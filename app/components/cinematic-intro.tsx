"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const INTRO_VIDEO = "https://pwq4weqahybvxr36.public.blob.vercel-storage.com/inovart/abertura.mp4";

export default function CinematicIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const unlock = () => setVisible(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") unlock();
    };
    window.addEventListener("keydown", onKeyDown);
    document.documentElement.classList.add("inovart-intro-active");
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("inovart-intro-active");
    };
  }, []);

  if (!visible) return null;

  return (
    <section className="cinematic-intro intro-immersive" aria-label="Abertura Inovart">
      <video
        className="intro-opening-video"
        src={INTRO_VIDEO}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={() => setVisible(false)}
        onError={() => setVisible(false)}
        aria-label="Vídeo de abertura da Inovart"
      />
      <div className="intro-video-shade" />
      <div className="intro-immersive-top">
        <span className="intro-immersive-mark">INOVART<span>®</span></span>
        <span>PUXADORES · DOBRADIÇAS · FERRAGENS</span>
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
