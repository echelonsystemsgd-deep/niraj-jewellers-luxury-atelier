"use client";

export interface UploadedMediaResult {
  url: string;
  mediaType: "image" | "video";
  originalSize: number;
  uploadedSize: number;
}

const VIDEO_EXTS = new Set(["mp4", "mov", "m4v", "webm", "3gp", "avi", "mkv"]);
const IMAGE_EXTS = new Set([
  "jpg",
  "jpeg",
  "png",
  "webp",
  "gif",
  "heic",
  "heif",
  "avif",
  "bmp",
  "tif",
  "tiff",
]);

export function detectMediaKind(file: File): "image" | "video" | "unknown" {
  const mime = (file.type || "").toLowerCase();
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (mime.startsWith("video/") || VIDEO_EXTS.has(ext)) return "video";
  if (mime.startsWith("image/") || IMAGE_EXTS.has(ext)) return "image";
  return "unknown";
}

/**
 * Compresses browser-decodable photos (JPG, PNG, WebP, BMP) to crisp JPEG (<= 1800px).
 * Safely falls back to the original file for HEIC/AVIF/GIF or any non-decodable format,
 * with a 6-second timeout so mobile browsers never hang.
 */
async function prepareImageFile(file: File): Promise<File> {
  const kind = detectMediaKind(file);
  const ext = (file.name.split(".").pop() || "").toLowerCase();

  if (kind !== "image" || file.type === "image/gif" || ext === "gif") {
    return file;
  }

  return new Promise((resolve) => {
    let settled = false;
    const done = (out: File) => {
      if (!settled) {
        settled = true;
        resolve(out);
      }
    };

    const timer = setTimeout(() => done(file), 6000);
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      clearTimeout(timer);
      URL.revokeObjectURL(objectUrl);

      const MAX_DIM = 1800;
      let { width, height } = img;
      if (!width || !height) {
        done(file);
        return;
      }

      if (width > MAX_DIM || height > MAX_DIM) {
        if (width >= height) {
          height = Math.round((height * MAX_DIM) / width);
          width = MAX_DIM;
        } else {
          width = Math.round((width * MAX_DIM) / height);
          height = MAX_DIM;
        }
      }

      try {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          done(file);
          return;
        }

        // White fill for transparent PNGs so JPEG never gets a black background
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size === 0) {
              done(file);
              return;
            }
            const baseName = file.name.replace(/\.[^.]+$/, "") || "piece";
            done(new File([blob], `${baseName}.jpg`, { type: "image/jpeg" }));
          },
          "image/jpeg",
          0.86
        );
      } catch {
        done(file);
      }
    };

    img.onerror = () => {
      clearTimeout(timer);
      URL.revokeObjectURL(objectUrl);
      done(file);
    };

    img.src = objectUrl;
  });
}

/**
 * Uploads any photo or video (up to 50MB) directly to Supabase Storage using a
 * server-issued Signed Upload URL — completely bypassing Vercel's 4.5MB body limit.
 */
export async function uploadMediaFile(rawFile: File): Promise<UploadedMediaResult> {
  const originalSize = rawFile.size;
  const kind = detectMediaKind(rawFile);

  if (kind === "unknown") {
    throw new Error(
      `Unsupported file "${rawFile.name}". Please choose a photo (JPG, PNG, WebP, HEIC) or video (MP4, MOV, WebM).`
    );
  }

  const fileToUpload = kind === "image" ? await prepareImageFile(rawFile) : rawFile;

  if (fileToUpload.size > 50 * 1024 * 1024) {
    throw new Error("File is larger than 50MB. Please choose a smaller photo or video.");
  }

  // Step 1: Request a signed direct-upload URL from our authenticated API route (tiny JSON body)
  const signRes = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      filename: fileToUpload.name,
      contentType: fileToUpload.type || "",
      size: fileToUpload.size,
    }),
  });

  const signText = await signRes.text();
  let signData: {
    signedUrl?: string;
    publicUrl?: string;
    contentType?: string;
    mediaType?: "image" | "video";
    error?: string;
  } = {};

  try {
    signData = JSON.parse(signText);
  } catch {
    throw new Error(`Server error (${signRes.status}) while preparing upload.`);
  }

  if (!signRes.ok || !signData.signedUrl || !signData.publicUrl) {
    throw new Error(signData.error || "Could not authorise upload. Please refresh and sign in again.");
  }

  // Step 2: PUT the binary directly to Supabase Storage (supports up to 50MB, zero Vercel limit)
  const putRes = await fetch(signData.signedUrl, {
    method: "PUT",
    headers: {
      "Content-Type": signData.contentType || fileToUpload.type || "application/octet-stream",
      "x-upsert": "true",
    },
    body: fileToUpload,
  });

  if (!putRes.ok) {
    const errText = await putRes.text().catch(() => "");
    throw new Error(
      `Cloud storage upload failed (${putRes.status})${errText ? `: ${errText.slice(0, 140)}` : "."}`
    );
  }

  return {
    url: signData.publicUrl,
    mediaType: signData.mediaType || kind,
    originalSize,
    uploadedSize: fileToUpload.size,
  };
}
