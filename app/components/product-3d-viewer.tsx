"use client";

import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Box, Camera, Rotate3D, X } from "lucide-react";

export type ModelProduct = {
  id: string;
  name: string;
  modelPath: string;
  measure?: string;
};

type Props = {
  products: ModelProduct[];
  assets: Record<string, string>;
  activeId: string;
  onSelect: (id: string) => void;
  open: boolean;
  initialCameraMode?: boolean;
  onClose: () => void;
};

class ModelBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(_error: Error, _info: ErrorInfo) {}
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function ProductModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <Bounds fit clip observe margin={1.3}><Center><group rotation={[0, Math.PI / 2, 0]}><primitive object={model} /></group></Center></Bounds>;
}

export function MiniProductPreview({ modelUrl }: { modelUrl?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = host.current;
    if (!node || visible) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "120px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);
  return (
    <div className="iv-mini-3d" ref={host} aria-label="Prévia tridimensional do produto">
      {visible && modelUrl ? (
        <ModelBoundary fallback={<div className="iv-mini-3d-loading">3D INDISPONÍVEL</div>}>
          <Canvas camera={{ position: [0, 0, 3.2], fov: 42 }} dpr={[1, 1.2]} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
            <ambientLight intensity={1.45} />
            <directionalLight position={[3, 4, 5]} intensity={2.1} />
            <Suspense fallback={<Html center><span className="iv-model-loading">3D</span></Html>}>
              <ProductModel url={modelUrl} />
              <Environment preset="studio" />
            </Suspense>
            <OrbitControls enablePan={false} enableZoom={false} enableRotate autoRotate autoRotateSpeed={1.05} />
          </Canvas>
        </ModelBoundary>
      ) : <div className="iv-mini-3d-loading">{visible ? "MODELO EM PREPARAÇÃO" : "3D"}</div>}
      <span className="iv-mini-3d-caption"><Rotate3D size={11} /> PRÉVIA 3D</span>
    </div>
  );
}

function CameraLayer({ modelUrl }: { modelUrl?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [starting, setStarting] = useState(false);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  async function startCamera() {
    if (starting || ready) return;
    setError("");
    setStarting(true);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Seu navegador não liberou o acesso à câmera. Abra o site em Safari ou Chrome atualizado, usando HTTPS.");
      setStarting(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error("Não foi possível iniciar a visualização da câmera.");
      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;
      await video.play();
      setReady(true);
    } catch (cause) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      const name = cause instanceof Error ? cause.name : "";
      setError(name === "NotAllowedError" || name === "PermissionDeniedError"
        ? "A permissão da câmera foi bloqueada. Libere a câmera para este site nos Ajustes do navegador e tente novamente."
        : "Não conseguimos abrir a câmera agora. Feche outros aplicativos que estejam usando a câmera e tente novamente.");
    } finally {
      setStarting(false);
    }
  }

  return (
    <div className="iv-camera-stage">
      <video ref={videoRef} className="iv-camera-feed" autoPlay muted playsInline />
      {ready && modelUrl ? (
        <div className="iv-camera-model">
          <Canvas camera={{ position: [0, 0, 3.4], fov: 38 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} dpr={[1, 1.25]} style={{ touchAction: "none" }}>
            <ambientLight intensity={1.55} />
            <directionalLight position={[3, 4, 5]} intensity={2.2} />
            <Suspense fallback={null}>
              <ProductModel url={modelUrl} />
              <Environment preset="studio" />
            </Suspense>
          </Canvas>
        </div>
      ) : null}
      {!ready ? (
        <div className="iv-camera-status">
          <Camera size={27} />
          <strong>{starting ? "Abrindo câmera…" : error ? "Câmera indisponível" : "Veja como fica no seu ambiente"}</strong>
          <span>{error || "Toque para ativar a câmera traseira. O navegador vai solicitar sua permissão."}</span>
          <button type="button" onClick={startCamera} disabled={starting}>
            {starting ? "AGUARDE…" : error ? "TENTAR NOVAMENTE" : "ATIVAR CÂMERA"}
          </button>
        </div>
      ) : (
        <div className="iv-camera-guide"><span>POSICIONE A PEÇA NO AMBIENTE</span><i /></div>
      )}
      <p className="iv-camera-disclaimer">Pré-visualização por câmera. Para conferir o comprimento, use a medida técnica indicada no produto; a perspectiva pode variar com a distância.</p>
    </div>
  );
}
export default function Product3DViewer({ products, assets, activeId, onSelect, open, initialCameraMode = false, onClose }: Props) {
  const [cameraMode, setCameraMode] = useState(initialCameraMode);
  const active = products.find((product) => product.id === activeId) ?? products[0];
  const modelUrl = active ? assets[active.modelPath] : undefined;

  useEffect(() => { if (open) setCameraMode(initialCameraMode); }, [open, initialCameraMode]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="iv-viewer-layer" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="iv-viewer-modal" role="dialog" aria-modal="true" aria-label={cameraMode ? "Ver produto no meu espaço" : "Explorar produto em 3D"}>
        <header className="iv-viewer-header">
          <div><span className="iv-kicker">EXPERIÊNCIA INOVART</span><h2>{active?.name}</h2><p>{active?.measure || "Visualização tridimensional"}</p></div>
          <button type="button" onClick={onClose} aria-label="Fechar visualização"><X size={22} /></button>
        </header>
        <div className={cameraMode ? "iv-viewer-stage is-camera" : "iv-viewer-stage"}>
          {cameraMode ? <CameraLayer key={activeId} modelUrl={modelUrl} /> : (
            <>
              {modelUrl ? (
                <ModelBoundary key={activeId + modelUrl} fallback={<div className="iv-3d-fallback"><Box size={32}/><strong>Modelo 3D indisponível</strong><span>Não foi possível carregar este arquivo.</span></div>}>
                  <Canvas camera={{ position: [0, 0, 3.4], fov: 38 }} dpr={[1, 1.25]} gl={{ antialias: true, powerPreference: "low-power" }}>
                    <ambientLight intensity={1.25}/><directionalLight position={[3,4,5]} intensity={2}/>
                    <Suspense fallback={<Html center><span className="iv-model-loading">CARREGANDO MODELO…</span></Html>}>
                      <ProductModel url={modelUrl}/><Environment preset="studio"/>
                    </Suspense>
                    <OrbitControls enablePan={false} enableRotate enableZoom enableDamping dampingFactor={.08} minDistance={1.3} maxDistance={8}/>
                  </Canvas>
                </ModelBoundary>
              ) : <div className="iv-3d-fallback"><Box size={32}/><strong>Modelo 3D em preparação</strong><span>O arquivo deste produto ainda não foi localizado na biblioteca de mídia.</span></div>}
              <div className="iv-viewer-hint"><Rotate3D size={14}/> ARRASTE PARA GIRAR · PINÇA PARA APROXIMAR</div>
            </>
          )}
        </div>
        <footer className="iv-viewer-footer">
          <div className="iv-viewer-product-picker">{products.map((product) => <button key={product.id} type="button" className={product.id === activeId ? "is-active" : ""} onClick={() => onSelect(product.id)}>{product.name}</button>)}</div>
          <button type="button" className={cameraMode ? "iv-viewer-mode is-active" : "iv-viewer-mode"} onClick={() => setCameraMode(false)}><Rotate3D size={15}/> EXPLORAR EM 3D</button>
          <button type="button" className={!cameraMode ? "iv-viewer-mode" : "iv-viewer-mode is-active"} onClick={() => setCameraMode(true)}><Camera size={15}/> VER NO MEU ESPAÇO</button>
        </footer>
      </section>
    </div>
  );
}
