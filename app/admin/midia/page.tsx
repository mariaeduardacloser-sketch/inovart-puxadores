import type { Metadata } from "next";
import MediaUploader from "../../components/media-uploader";

export const metadata: Metadata = {
  title: "Preparar mídias | Inovart",
  robots: { index: false, follow: false },
};

export default function MediaSetupPage() {
  return <MediaUploader />;
}
