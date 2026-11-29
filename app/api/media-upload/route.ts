import { handleUpload } from "@vercel/blob/client";
import { NextResponse } from "next/server";

const allowedPaths = new Set([
  "inovart/abertura.mp4",
  "inovart/hero.jpg",
  "inovart/hero-mobile.jpg",
  "inovart/logo.png",
  "inovart/favicon.png",
  "inovart/models/puxador-sophia.glb",
  "inovart/models/puxador-colonial.glb",
  "inovart/models/puxador-bertolini.glb",
  "inovart/models/flor-de-lis.glb",
]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const secret = process.env.INOVART_ASSET_UPLOAD_SECRET;
        if (!secret || clientPayload !== secret) {
          throw new Error("Código de acesso inválido.");
        }
        if (!allowedPaths.has(pathname)) {
          throw new Error("Arquivo não autorizado para este envio.");
        }
        return {
          allowedContentTypes: [
            "video/mp4",
            "image/jpeg",
            "image/png",
            "model/gltf-binary",
            "application/octet-stream",
          ],
          maximumSizeInBytes: 64 * 1024 * 1024,
          addRandomSuffix: false,
          allowOverwrite: true,
          cacheControlMaxAge: 31536000,
        };
      },
      onUploadCompleted: async ({ blob }) => {
        console.info("Inovart media uploaded:", blob.pathname);
      },
    });

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Não foi possível preparar o envio.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
