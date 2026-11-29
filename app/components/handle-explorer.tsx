"use client";

import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Html, OrbitControls, useGLTF, Center } from "@react-three/drei";

const choices = [
  { name: "Flor de Lis", family: "Decorativo", file: "https://pwq4weqahybvxr36.public.blob.vercel-storage.com/inovart/models/flor-de-lis.glb", finish: "Metal clássico", color: "#b8a27e" },
  { name: "Bertolini", family: "Linear contemporâneo", file: "https://pwq4weqahybvxr36.public.blob.vercel-storage.com/inovart/models/puxador-bertolini.glb", finish: "Cromado", color: "#c9d3da" },
  { name: "Colonial", family: "Clássico", file: "https://pwq4weqahybvxr36.public.blob.vercel-storage.com/inovart/models/puxador-colonial.glb", finish: "Rústico", color: "#987a54" },
  { name: "Sophia", family: "Ponto", file: "https://pwq4weqahybvxr36.public.blob.vercel-storage.com/inovart/models/puxador-sophia.glb", finish: "Acabamento delicado", color: "#d2c6b5" },
];

function ProductModel({ file }: { file: string }) {
  const { scene } = useGLTF(file);
  return <Center><primitive object={scene} /></Center>;
}

export default function HandleExplorer() {
  const [selected, setSelected] = useState(1);
  const active = choices[selected];
  return (
    <section className="handle-explorer" id="experimente">
      <div className="handle-explorer-heading">
        <div><span className="eyebrow"><i/> EXPERIÊNCIA INOVART</span><h2>Um novo detalhe.<br/><em>Outra atmosfera.</em></h2></div>
        <p>Explore os modelos em três dimensões. Gire, aproxime e descubra os detalhes antes de escolher.</p>
      </div>
      <div className="handle-explorer-stage">
        <div className="handle-model-view">
          <div className="model-view-label"><span>MODELO 3D</span><span>360° · ARRASTE PARA GIRAR</span></div>
          <Canvas camera={{ position: [0, 0, 4.2], fov: 34 }} dpr={[1, 1.7]}>
            <ambientLight intensity={1.1}/>
            <directionalLight position={[3, 4, 5]} intensity={2.2}/>
            <Suspense fallback={<Html center><span className="model-loading">CARREGANDO MODELO…</span></Html>}>
              <ProductModel file={active.file}/>
              <Environment preset="studio"/>
            </Suspense>
            <OrbitControls enablePan={false} minDistance={2.2} maxDistance={7} autoRotate autoRotateSpeed={0.65}/>
          </Canvas>
          <div className="model-view-foot"><span>INOVART / OBJETO {String(selected + 1).padStart(2,"0")}</span><span>USE O MOUSE OU O TOQUE</span></div>
        </div>
        <div className="handle-selector">
          <span className="selector-kicker">ESCOLHA SEU DETALHE</span>
          <h3>{active.name}</h3><p>{active.family} <span>·</span> {active.finish}</p>
          <div className="handle-options">
            {choices.map((item, index) => <button key={item.name} className={selected === index ? "handle-option active" : "handle-option"} onClick={() => setSelected(index)} aria-pressed={selected === index}>
              <span className="option-index">0{index + 1}</span><span className="option-swatch" style={{ background: item.color }}/><span className="option-name">{item.name}<small>{item.family}</small></span><span className="option-arrow">↗</span>
            </button>)}
          </div>
          <div className="selector-note"><span>✳</span> A peça certa muda a leitura de todo o ambiente.</div>
        </div>
      </div>
    </section>
  );
}
