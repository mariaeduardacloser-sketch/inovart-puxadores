"use client";

import { useMemo, useState } from "react";
import { upload } from "@vercel/blob/client";
import { CheckCircle2, FileUp, LoaderCircle, LockKeyhole } from "lucide-react";

const fields = [
  { key: "video", label: "Vídeo de abertura", path: "inovart/abertura.mp4", accept: "video/mp4", hint: "lv_0_20261128222625.mp4" },
  { key: "hero", label: "Imagem do hero", path: "inovart/hero.jpg", accept: "image/jpeg,image/png", hint: "Imagem horizontal 1600 × 600" },
  { key: "logo", label: "Logo original", path: "inovart/logo.png", accept: "image/jpeg,image/png", hint: "Será convertido para PNG transparente" },
  { key: "sophia", label: "Modelo 3D — Sophia", path: "inovart/models/puxador-sophia.glb", accept: ".glb,model/gltf-binary", hint: "puxador-sophia.glb" },
  { key: "colonial", label: "Modelo 3D — Colonial Flor Rústica", path: "inovart/models/puxador-colonial.glb", accept: ".glb,model/gltf-binary", hint: "puxador-colonial.glb" },
  { key: "bertolini", label: "Modelo 3D — Evidence Bertolini", path: "inovart/models/puxador-bertolini.glb", accept: ".glb,model/gltf-binary", hint: "puxador-bertolini.glb" },
  { key: "flor", label: "Modelo 3D — Flor de Lis", path: "inovart/models/flor-de-lis.glb", accept: ".glb,model/gltf-binary", hint: "flor-de-lis.glb" },
] as const;

type FieldKey = (typeof fields)[number]["key"];
type SelectedFiles = Partial<Record<FieldKey, File>>;

function toPng(source: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    source.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Não foi possível preparar a imagem da logo."));
    }, "image/png");
  });
}

async function makeMobileHero(file: File): Promise<File> {
  const image = await createImageBitmap(file);
  const targetAspect = 4 / 3;
  let sx = 0;
  let sy = 0;
  let sw = image.width;
  let sh = image.height;

  if (image.width / image.height > targetAspect) {
    sw = Math.round(image.height * targetAspect);
    sx = Math.round((image.width - sw) / 2);
  } else {
    sh = Math.round(image.width / targetAspect);
    sy = Math.round((image.height - sh) / 2);
  }

  const output = document.createElement("canvas");
  output.width = sw;
  output.height = sh;
  const context = output.getContext("2d");
  if (!context) throw new Error("Não foi possível preparar a versão mobile do banner.");
  context.drawImage(image, sx, sy, sw, sh, 0, 0, sw, sh);
  const blob = await new Promise<Blob>((resolve, reject) => {
    output.toBlob(
      (result) => result ? resolve(result) : reject(new Error("Falha ao gerar o banner mobile.")),
      "image/jpeg",
      0.9
    );
  });
  image.close();
  return new File([blob], "hero-mobile.jpg", { type: "image/jpeg" });
}

async function makeTransparentLogo(file: File, symbolOnly = false): Promise<File> {
  const image = await createImageBitmap(file);
  const source = document.createElement("canvas");
  source.width = image.width;
  source.height = image.height;
  const sourceContext = source.getContext("2d", { willReadFrequently: true });
  if (!sourceContext) throw new Error("Seu navegador não conseguiu processar a logo.");
  sourceContext.drawImage(image, 0, 0);

  const pixels = sourceContext.getImageData(0, 0, source.width, source.height);
  const { data } = pixels;
  for (let index = 0; index < data.length; index += 4) {
    const max = Math.max(data[index], data[index + 1], data[index + 2]);
    const min = Math.min(data[index], data[index + 1], data[index + 2]);
    if (max < 27) data[index + 3] = 0;
    else if (max < 48 && max - min < 22) data[index + 3] = Math.round(data[index + 3] * ((max - 27) / 21));
  }
  sourceContext.putImageData(pixels, 0, 0);

  const output = document.createElement("canvas");
  const context = output.getContext("2d");
  if (!context) throw new Error("Não foi possível preparar a logo.");

  if (symbolOnly) {
    const left = Math.round(source.width * 0.40);
    const top = Math.round(source.height * 0.35);
    const width = Math.round(source.width * 0.22);
    const height = Math.round(source.height * 0.17);
    output.width = width;
    output.height = height;
    context.drawImage(source, left, top, width, height, 0, 0, width, height);
  } else {
    // Horizontal lockup: the original IP monogram at left and the exact
    // INOVART / PUXADORES lettering at right, with the black background removed.
    output.width = 660;
    output.height = 220;
    context.drawImage(
      source,
      Math.round(source.width * 0.40),
      Math.round(source.height * 0.35),
      Math.round(source.width * 0.22),
      Math.round(source.height * 0.17),
      0,
      5,
      215,
      210
    );
    context.drawImage(
      source,
      Math.round(source.width * 0.295),
      Math.round(source.height * 0.49),
      Math.round(source.width * 0.39),
      Math.round(source.height * 0.09),
      222,
      52,
      425,
      122
    );
  }

  const blob = await toPng(output);
  image.close();
  return new File([blob], symbolOnly ? "favicon.png" : "logo.png", { type: "image/png" });
}

export default function MediaUploader() {
  const [secret, setSecret] = useState("");
  const [selected, setSelected] = useState<SelectedFiles>({});
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const selectedCount = useMemo(
    () => fields.filter((field) => selected[field.key]).length,
    [selected]
  );

  function selectFile(key: FieldKey, file?: File) {
    setSelected((current) => ({ ...current, [key]: file }));
    setStatus((current) => ({ ...current, [key]: "" }));
    setError("");
  }

  async function sendFile(path: string, file: File) {
    return upload(path, file, {
      access: "public",
      handleUploadUrl: "/api/media-upload",
      clientPayload: secret.trim(),
    });
  }

  async function sendAll() {
    if (!secret.trim()) {
      setError("Digite o código de acesso para continuar.");
      return;
    }
    if (selectedCount === 0) {
      setError("Selecione pelo menos um arquivo.");
      return;
    }

    setBusy(true);
    setError("");
    const nextStatus: Record<string, string> = { ...status };
    try {
      for (const field of fields) {
        const file = selected[field.key];
        if (!file) continue;
        nextStatus[field.key] = "Enviando…";
        setStatus({ ...nextStatus });

        if (field.key === "logo") {
          const [logo, favicon] = await Promise.all([
            makeTransparentLogo(file, false),
            makeTransparentLogo(file, true),
          ]);
          await sendFile("inovart/logo.png", logo);
          nextStatus.logo = "Logo horizontal enviada";
          setStatus({ ...nextStatus });
          await sendFile("inovart/favicon.png", favicon);
          nextStatus.logo = "Logo e favicon IP enviados";
        } else if (field.key === "hero") {
          const mobile = await makeMobileHero(file);
          await sendFile("inovart/hero.jpg", file);
          nextStatus.hero = "Banner desktop enviado";
          setStatus({ ...nextStatus });
          await sendFile("inovart/hero-mobile.jpg", mobile);
          nextStatus.hero = "Banners desktop e mobile enviados";
        } else {
          await sendFile(field.path, file);
          nextStatus[field.key] = "Enviado";
        }
        setStatus({ ...nextStatus });
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Falha durante o envio.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="iv-upload-page">
      <div className="iv-upload-card">
        <div className="iv-upload-brand">INOVART <span>MEDIA SETUP</span></div>
        <div className="iv-upload-icon"><LockKeyhole size={22} /></div>
        <h1>Preparar mídias<br /><em>da Inovart.</em></h1>
        <p className="iv-upload-intro">
          Envie o vídeo de abertura, o banner, a logo e os quatro modelos 3D para a biblioteca privada de trabalho do site.
        </p>

        <label className="iv-upload-secret">
          <span>CÓDIGO DE ACESSO</span>
          <input
            type="password"
            value={secret}
            onChange={(event) => setSecret(event.target.value)}
            autoComplete="off"
            placeholder="Digite o código recebido"
          />
        </label>

        <div className="iv-upload-fields">
          {fields.map((field) => (
            <label className="iv-upload-field" key={field.key}>
              <span className="iv-upload-field-title">
                <b>{field.label}</b>
                {status[field.key] ? (
                  <small className="iv-upload-status"><CheckCircle2 size={13} /> {status[field.key]}</small>
                ) : null}
              </span>
              <span className="iv-upload-file-row">
                <span className="iv-upload-file-name">
                  {selected[field.key]?.name ?? field.hint}
                </span>
                <span className="iv-upload-browse">ESCOLHER</span>
              </span>
              <input
                type="file"
                accept={field.accept}
                onChange={(event) => selectFile(field.key, event.target.files?.[0])}
                disabled={busy}
              />
            </label>
          ))}
        </div>

        {error ? <p className="iv-upload-error" role="alert">{error}</p> : null}

        <button className="iv-upload-submit" type="button" onClick={sendAll} disabled={busy || selectedCount === 0}>
          {busy ? <LoaderCircle size={18} className="iv-spin" /> : <FileUp size={18} />}
          {busy ? "ENVIANDO ARQUIVOS…" : `ENVIAR ${selectedCount} ARQUIVO(S)`}
        </button>
        <p className="iv-upload-footnote">
          Os GLBs são enviados diretamente para o armazenamento de mídia, sem passar pelo limite de upload de uma função do site.
        </p>
      </div>
    </main>
  );
}
