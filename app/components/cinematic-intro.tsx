"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import styles from "./cinematic-intro.module.css";

type Props = {
  src?: string;
  mobileSrc?: string;
};

export default function CinematicIntro({ src, mobileSrc }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(true);
  const [selectedSrc, setSelectedSrc] = useState(src);

  useEffect(() => {
    const chooseVideo = () => {
      const isMobile = window.matchMedia("(max-width: 650px)").matches;
      setSelectedSrc(isMobile && mobileSrc ? mobileSrc : src);
    };
    chooseVideo();
    window.addEventListener("resize", chooseVideo);
    return () => window.removeEventListener("resize", chooseVideo);
  }, [src, mobileSrc]);

  useEffect(() => {
    if (!src) {
      setVisible(false);
      return;
    }
    try {
      if (window.sessionStorage.getItem("inovart-intro-seen-v3") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Storage may be blocked; the intro still works for this page view.
    }
    setVisible(true);
    const timer = window.setTimeout(finish, 30000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    if (!visible || !selectedSrc || !videoRef.current) return;
    const video = videoRef.current;
    video.load();
    const playback = video.play();
    if (playback) playback.catch(() => {
      // Keep the cinematic screen; native controls still allow the visitor to continue.
    });
  }, [visible, selectedSrc]);

  function finish() {
    setVisible(false);
    try {
      window.sessionStorage.setItem("inovart-intro-seen-v3", "1");
    } catch {
      // Ignore storage restrictions.
    }
  }

  if (!visible || !src) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-label="Abertura Inovart">
      <video
        ref={videoRef}
        className={styles.video}
        src={selectedSrc || src}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finish}
        onError={finish}
      />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.copy}>
        <p className={styles.eyebrow}>INOVART PUXADORES</p>
        <h1>Bem-vindo ao universo Inovart.<br /><em>Onde cada detalhe transforma ambientes.</em></h1>
        <p className={styles.subtitle}>Puxadores, dobradiças e ferragens para dar vida aos seus projetos.</p>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={finish} aria-label="Pular abertura">
          <span>PULAR ABERTURA</span>
          <X size={17} />
        </button>
      </div>
    </div>
  );
}
