import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const MAX_BYTES = 50 * 1024 * 1024; // 50MB max (direct to Supabase Storage)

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

function inferExtAndMime(filename: string, rawType: string) {
  const extFromName = (filename.split(".").pop() || "").toLowerCase().trim();
  const typeLower = (rawType || "").toLowerCase().trim();

  let ext = extFromName;
  if (!ext || (!IMAGE_EXTS.has(ext) && !VIDEO_EXTS.has(ext))) {
    if (typeLower.includes("webp")) ext = "webp";
    else if (typeLower.includes("png")) ext = "png";
    else if (typeLower.includes("gif")) ext = "gif";
    else if (typeLower.includes("heic")) ext = "heic";
    else if (typeLower.includes("heif")) ext = "heif";
    else if (typeLower.includes("avif")) ext = "avif";
    else if (typeLower.includes("quicktime") || typeLower.includes("mov")) ext = "mov";
    else if (typeLower.includes("webm")) ext = "webm";
    else if (typeLower.includes("video")) ext = "mp4";
    else ext = "jpg";
  }

  const isVideo = typeLower.startsWith("video/") || VIDEO_EXTS.has(ext);
  let contentType = typeLower;

  if (!contentType || contentType === "application/octet-stream") {
    const mimeMap: Record<string, string> = {
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      webp: "image/webp",
      gif: "image/gif",
      heic: "image/heic",
      heif: "image/heif",
      avif: "image/avif",
      bmp: "image/bmp",
      tif: "image/tiff",
      tiff: "image/tiff",
      mp4: "video/mp4",
      mov: "video/quicktime",
      m4v: "video/x-m4v",
      webm: "video/webm",
      "3gp": "video/3gpp",
    };
    contentType = mimeMap[ext] || (isVideo ? "video/mp4" : "image/jpeg");
  }

  return { ext, contentType, mediaType: isVideo ? ("video" as const) : ("image" as const) };
}

async function getAuthenticatedAdminSupabase() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get("niraj_admin_session")?.value;
  const supabase = await createClient();

  let {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && adminSession !== "authenticated_owner") {
    return { supabase: null, error: "Unauthorized: Please sign in to the staff dashboard." };
  }

  if (!user && adminSession === "authenticated_owner") {
    const allowedOwnerEmail = (
      process.env.OWNER_EMAIL || "nirajjewellers@hotmail.com"
    ).toLowerCase();
    const allowedOwnerPassword = process.env.OWNER_PASSWORD || "Website2026!!";
    const { data: signInData } = await supabase.auth.signInWithPassword({
      email: allowedOwnerEmail,
      password: allowedOwnerPassword,
    });
    if (signInData?.user) {
      user = signInData.user;
    }
  }

  return { supabase, error: null };
}

function buildObjectPath(filename: string, ext: string) {
  const cleanBase =
    (filename || "piece")
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
      .slice(0, 48) || "piece";

  return `pieces/${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${cleanBase}.${ext}`;
}

export async function POST(request: NextRequest) {
  try {
    const { supabase, error: authError } = await getAuthenticatedAdminSupabase();
    if (!supabase || authError) {
      return NextResponse.json({ error: authError || "Unauthorized" }, { status: 401 });
    }

    const reqContentType = request.headers.get("content-type") || "";

    // MODE 1 (PRIMARY): JSON request -> returns a Signed Upload URL so the browser uploads
    // directly to Supabase Storage (bypasses Vercel's 4.5MB serverless body limit, supports up to 50MB).
    if (reqContentType.includes("application/json")) {
      const body = (await request.json()) as {
        filename?: string;
        contentType?: string;
        size?: number;
      };

      const filename = body.filename || "upload.jpg";
      const size = Number(body.size || 0);

      if (size > MAX_BYTES) {
        return NextResponse.json(
          { error: "File exceeds the 50MB upload limit." },
          { status: 400 }
        );
      }

      const { ext, contentType, mediaType } = inferExtAndMime(
        filename,
        body.contentType || ""
      );
      const objectPath = buildObjectPath(filename, ext);

      const { data: signed, error: signError } = await supabase.storage
        .from("vault-media")
        .createSignedUploadUrl(objectPath);

      if (signError || !signed) {
        return NextResponse.json(
          { error: `Could not prepare upload: ${signError?.message || "Unknown error"}` },
          { status: 500 }
        );
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("vault-media").getPublicUrl(objectPath);

      return NextResponse.json({
        success: true,
        signedUrl: signed.signedUrl,
        token: signed.token,
        path: objectPath,
        publicUrl,
        contentType,
        mediaType,
      });
    }

    // MODE 2 (FALLBACK): Direct multipart FormData upload for small files (< 4MB)
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File exceeds the 50MB upload limit." },
        { status: 400 }
      );
    }

    const { ext, contentType, mediaType } = inferExtAndMime(file.name, file.type);
    const objectPath = buildObjectPath(file.name, ext);
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from("vault-media")
      .upload(objectPath, buffer, {
        contentType,
        cacheControl: "31536000",
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: `Upload failed: ${uploadError.message}` },
        { status: 500 }
      );
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("vault-media").getPublicUrl(objectPath);

    return NextResponse.json({
      success: true,
      url: publicUrl,
      mediaType,
      path: objectPath,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
