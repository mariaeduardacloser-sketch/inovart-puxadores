"use client";

import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Bounds,
  Center,
  Environment,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Box, Rotate3D } from "lucide-react";

export type ModelProduct = {
  id: string;
  name: string;
  modelPath: string;
};

type Props = {
  products: ModelProduct[];
  assets: Record<string, string>;
  activeId: string;
  onSelect: (id: string) => void;
};

class ModelBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // A missing or malformed model should not take down the storefront.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function ProductModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);

  return (
    <Bounds fit clip observe margin={1.35}>
      <Center>
        <primitive object={model} />
      </Center>
    </Bounds>
  );
}

export default function Product3DViewer({
  products,
  assets,
  activeId,
  onSelect,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const active = products.find((product) => product.id === activeId) ?? products[0];
  const modelUrl = active ? assets[active.modelPath] : undefined;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || nearViewport) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [nearViewport]);

  return (
    <section className="iv-3d-section" id="iv-3d" ref={sectionRef}>
      <div className="iv-section-heading iv-3d-heading">
        <div>
          <span className="iv-kicker">EXPERIÊNCIA INOVART</span>
          <h2>Observe de perto.<br /><em>Explore em 3D.</em></h2>
        </div>
        <p>Gire cada peça, aproxime e descubra os detalhes antes de escolher.</p>
      </div>

      <div className="iv-3d-layout">
        <div className="iv-3d-stage">
          <div className="iv-3d-stage-top">
            <span><Rotate3D size={15} /> VISUALIZAÇÃO INTERATIVA</span>
            <span>360° · ARRASTE PARA GIRAR</span>
          </div>
          {nearViewport && modelUrl ? (
            <ModelBoundary
              key={activeId + modelUrl}
              fallback={
                <div className="iv-3d-fallback">
                  <Box size={34} />
                  <strong>Modelo 3D indisponível</strong>
                  <span>Vamos conferir o arquivo deste produto.</span>
                </div>
              }
            >
              <Canvas
                camera={{ position: [0, 0, 3.4], fov: 38 }}
                dpr={[1, 1.25]}
                gl={{ antialias: true, powerPreference: "low-power" }}
              >
                <ambientLight intensity={1.25} />
                <directionalLight position={[3, 4, 5]} intensity={2} />
                <Suspense
                  fallback={
                    <Html center>
                      <span className="iv-model-loading">CARREGANDO MODELO…</span>
                    </Html>
                  }
                >
                  <ProductModel url={modelUrl} />
                  <Environment preset="studio" />
                </Suspense>
                <OrbitControls
                  enablePan={false}
                  enableDamping
                  dampingFactor={0.08}
                  autoRotate
                  autoRotateSpeed={0.45}
                  minDistance={1.3}
                  maxDistance={8}
                />
              </Canvas>
            </ModelBoundary>
          ) : (
            <div className="iv-3d-fallback">
              <Box size={34} />
              <strong>{nearViewport ? "Modelo 3D em preparação" : "Explore os modelos Inovart"}</strong>
              <span>
                {nearViewport
                  ? "Os arquivos 3D serão exibidos assim que a mídia for carregada."
                  : "Selecione uma peça para abrir a visualização interativa."}
              </span>
            </div>
          )}
          <div className="iv-3d-stage-bottom">
            <span>{active?.name ?? "COLEÇÃO INOVART"}</span>
            <span>USE O MOUSE OU O TOQUE</span>
          </div>
        </div>

        <aside className="iv-3d-picker">
          <span className="iv-picker-label">ESCOLHA UMA PEÇA</span>
          {products.map((product, index) => (
            <button
              type="button"
              key={product.id}
              onClick={() => onSelect(product.id)}
              className={product.id === activeId ? "iv-model-choice is-active" : "iv-model-choice"}
              aria-pressed={product.id === activeId}
            >
              <span className="iv-model-number">0{index + 1}</span>
              <span>{product.name}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
          <p className="iv-3d-note">
            A visualização em 3D é o primeiro passo. A experiência com câmera será adicionada após a definição da tecnologia compatível com iPhone e Android.
          </p>
        </aside>
      </div>
    </section>
  );
}
