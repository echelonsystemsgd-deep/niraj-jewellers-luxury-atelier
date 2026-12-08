"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Upload,
  Check,
  Copy,
  AlertCircle,
  Sparkles,
  Loader2,
  Video,
  CheckCircle2,
} from "lucide-react";
import { uploadMediaFile } from "@/lib/admin-upload";

interface UploadedEntry {
  url: string;
  name: string;
  mediaType: "image" | "video";
  sizeLabel: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MediaManager() {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadedItems, setUploadedItems] = useState<UploadedEntry[]>([]);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError("");

    try {
      const nextEntries: UploadedEntry[] = [];
      for (const file of Array.from(files)) {
        const res = await uploadMediaFile(file);
        nextEntries.push({
          url: res.url,
          name: file.name,
          mediaType: res.mediaType,
          sizeLabel: `${formatBytes(res.uploadedSize)} (${res.mediaType.toUpperCase()})`,
        });
      }
      setUploadedItems((prev) => [...nextEntries, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* 1. Direct Cloud Storage Info */}
      <div className="p-4 bg-[#FAF5E8] border border-[#D4AF37]/40 rounded-2xl flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-[#8C6212] shrink-0 mt-0.5" />
        <div className="text-xs text-[#8C6212] leading-relaxed">
          <p className="font-bold">Direct Cloud Media Uploader (All Formats · Up to 50MB)</p>
          <p className="mt-0.5 text-[#5A5960]">
            Photos from iPhone, Android, or WhatsApp are auto-optimised and uploaded straight to your Supabase Cloud Storage CDN. Supports JPG, PNG, WebP, HEIC, AVIF, MP4, MOV, and WebM.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* 2. Direct Phone / Desktop Upload Zone */}
      <div className="p-6 bg-white border border-[#E8DEC8] rounded-2xl shadow-xs space-y-4">
        <h2 className="font-serif text-base font-bold text-[#141416] border-b border-[#E8DEC8]/60 pb-3 flex items-center gap-2">
          <Upload className="w-4 h-4 text-[#8C6212]" />
          <span>Upload Phone Photo or Workshop Video</span>
        </h2>

        <div className="border-2 border-dashed border-[#D4AF37]/60 hover:border-[#996515] rounded-xl p-8 text-center bg-[#FAF9F5] transition-colors">
          <input
            type="file"
            id="media-file-input"
            multiple
            accept="image/*,video/*,.heic,.heif,.avif,.webp,.jpg,.jpeg,.png,.mp4,.mov,.m4v,.webm"
            onChange={handleFileSelect}
            disabled={uploading}
            className="hidden"
          />
          <label
            htmlFor="media-file-input"
            className="cursor-pointer flex flex-col items-center justify-center space-y-2"
          >
            <div className="w-12 h-12 rounded-full bg-white border border-[#E8DEC8] flex items-center justify-center text-[#8C6212] shadow-sm">
              {uploading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Upload className="w-5 h-5" />
              )}
            </div>
            <span className="text-xs font-bold text-[#141416]">
              {uploading
                ? "Uploading directly to cloud storage..."
                : "Tap to choose photo(s) or video from Phone / Gallery"}
            </span>
            <span className="text-[11px] text-[#7A705E]">
              JPG, PNG, WebP, HEIC, AVIF, MP4, MOV, WebM (max 50MB)
            </span>
          </label>
        </div>

        {/* Uploaded Files List with 1-Click Copy URL */}
        {uploadedItems.length > 0 && (
          <div className="space-y-2.5 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Uploaded to Cloud ({uploadedItems.length})</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {uploadedItems.map((item, idx) => (
                <div
                  key={`${item.url}-${idx}`}
                  className="p-3 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] flex items-center gap-3"
                >
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-[#141416] shrink-0 flex items-center justify-center">
                    {item.mediaType === "video" ? (
                      <Video className="w-6 h-6 text-[#C6A75E]" />
                    ) : (
                      <Image
                        src={item.url}
                        alt={item.name}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#141416] truncate">{item.name}</p>
                    <p className="text-[10px] text-[#7A705E]">{item.sizeLabel}</p>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.url)}
                      className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E8DEC8] hover:border-[#996515] text-[10px] font-semibold text-[#141416] cursor-pointer"
                    >
                      {copiedUrl === item.url ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied URL!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#8C6212]" />
                          <span>Copy Cloud URL</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
