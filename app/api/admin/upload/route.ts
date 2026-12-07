import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "video/mp4",
  "video/quicktime",
]);

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const adminSession = cookieStore.get("niraj_admin_session")?.value;
    const supabase = await createClient();

    let {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user && adminSession !== "authenticated_owner") {
      return NextResponse.json(
        { error: "Unauthorized: Please sign in to the staff dashboard." },
        { status: 401 }
      );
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

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const mimeType = file.type || "image/jpeg";
    if (!ALLOWED_TYPES.has(mimeType)) {
      return NextResponse.json(
        { error: `Unsupported file type (${mimeType}). Please upload JPG, PNG, WebP, or MP4.` },
        { status: 400 }
      );
    }

    // 20MB max guard
    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File is too large (max 20MB)." },
        { status: 400 }
      );
    }

    const safeExt =
      mimeType === "image/webp"
        ? "webp"
        : mimeType === "image/png"
        ? "png"
        : mimeType === "video/mp4"
        ? "mp4"
        : mimeType === "video/quicktime"
        ? "mov"
        : "jpg";

    const cleanBase = (file.name || "piece")
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
      .slice(0, 40) || "piece";

    const objectPath = `pieces/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}-${cleanBase}.${safeExt}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { error: uploadError } = await supabase.storage
      .from("vault-media")
      .upload(objectPath, buffer, {
        contentType: mimeType,
        cacheControl: "31536000",
        upsert: false,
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
      mediaType: mimeType.startsWith("video/") ? "video" : "image",
      path: objectPath,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
