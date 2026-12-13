import { supabase } from "@/integrations/supabase/client";
import type { ImageRendition } from "./project-renditions";
/** Browser event only; preserve the original URL in the album and attach optional lightweight copies. */
export async function uploadImageRenditions(file: File): Promise<ImageRendition | undefined> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return;
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const width = bitmap.width,
      height = bitmap.height;
    const urls: string[] = [];
    const widths: number[] = [];
    for (const target of [640, 1280]) {
      const ratio = Math.min(1, target / width, 1920 / height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/webp", 0.8),
      );
      if (!blob || blob.type !== "image/webp") return;
      const name = `rendition-${crypto.randomUUID()}-${target}.webp`;
      const { data, error } = await supabase.storage
        .from("projets")
        .upload(name, blob, { contentType: "image/webp" });
      if (error || !data) return;
      urls.push(supabase.storage.from("projets").getPublicUrl(data.path).data.publicUrl);
      widths.push(canvas.width);
    }
    const small = urls[0],
      large = urls[1],
      smallWidth = widths[0],
      largeWidth = widths[1];
    if (!small || !large || !smallWidth || !largeWidth) return;
    return { small, large, smallWidth, largeWidth, width, height };
  } catch {
    return;
  } finally {
    bitmap?.close();
  }
}
