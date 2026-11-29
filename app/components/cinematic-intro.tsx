"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, X } from "lucide-react";

type Props = {
  src?: string;
  poster?: string;
};

export default function CinematicIntro({ src, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!src) return;
    try {
      if (window.sessionStorage.getItem("inovart-intro-seen") === "1") return;
    } catch {
      // Storage may be blocked; the intro still works for this page view.
    }

    setVisible(true);
    const timer = window.setTimeout(finish, 12000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  function finish() {
    setVisible(false);
    try {
      window.sessionStorage.setItem("inovart-intro-seen", "1");
    } catch {
      // Ignore storage restrictions.
    }
  }

  function toggleAudio() {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  }

  if (!visible || !src) return null;

  return (
    <div className="iv-intro" role="dialog" aria-label="Abertura Inovart">
      {poster ? (
        <div
          className="iv-intro-backdrop"
          style={{ backgroundImage: `url("${poster}")` }}
          aria-hidden="true"
        />
      ) : null}
      <video
        ref={videoRef}
        className="iv-intro-video"
        src={src}
        poster={poster}
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onEnded={finish}
        onError={finish}
      />
      <div className="iv-intro-controls">
        <button type="button" onClick={toggleAudio} aria-label={muted ? "Ativar som" : "Silenciar vídeo"}>
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          <span>{muted ? "ATIVAR SOM" : "SILENCIAR"}</span>
        </button>
        <button type="button" onClick={finish} aria-label="Pular abertura">
          <span>PULAR ABERTURA</span>
          <X size={17} />
        </button>
      </div>
    </div>
  );
}
