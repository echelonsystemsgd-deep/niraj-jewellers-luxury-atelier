"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Check,
  Archive,
  Trash2,
  Upload,
  Plus,
  Eye,
  AlertCircle,
  Gem,
  CheckCircle2,
  Layers,
  Image as ImageIcon,
  Tag,
  X,
  ChevronDown,
  ChevronUp,
  Loader2,
  Video,
  Star,
} from "lucide-react";
import {
  updatePieceAction,
  createPieceAction,
  deletePieceAction,
  permanentlyDeletePieceAction,
  PiecePayload,
} from "@/app/admin/actions";
import { ShowroomDossierModal } from "@/components/atelier/ShowroomDossierModal";
import { CollectionItem } from "@/data/collections-data";
import { uploadMediaFile, detectMediaKind } from "@/lib/admin-upload";

interface PieceFormProps {
  initialData?: PiecePayload;
  isNew?: boolean;
}

const PRIMARY_CATEGORIES = [
  { value: "karas", label: "Karas" },
  { value: "kangans", label: "Kangans" },
  { value: "bangles", label: "Bangles & Sets" },
  { value: "earrings", label: "Earrings" },
  { value: "bridal", label: "Bridal Suites" },
  { value: "rings", label: "Diamond Rings" },
  { value: "polki-heritage", label: "Polki & Kundan" },
  { value: "gemstones", label: "Gemstones" },
  { value: "custom", label: "+ Custom" },
];

const CATEGORY_DEFAULTS: Record<
  string,
  { metal_purity: string; hallmark_text: string; metal: string; tags: string[] }
> = {
  karas: {
    metal_purity: "22ct Gold (916 Hallmarked)",
    hallmark_text: "UK London Assay Office 916",
    metal: "22ct Gold",
    tags: ["22ct Gold", "Kara", "London Assay"],
  },
  kangans: {
    metal_purity: "22ct Gold (916 Hallmarked)",
    hallmark_text: "UK London Assay Office 916",
    metal: "22ct Gold",
    tags: ["22ct Gold", "Kangan", "London Assay"],
  },
  bangles: {
    metal_purity: "22ct Gold (916 Hallmarked)",
    hallmark_text: "UK London Assay Office 916",
    metal: "22ct Gold",
    tags: ["22ct Gold", "Bangles", "London Assay"],
  },
  earrings: {
    metal_purity: "22ct Gold (916 Hallmarked)",
    hallmark_text: "UK London Assay Office 916",
    metal: "22ct Gold",
    tags: ["22ct Gold", "Earrings", "London Assay"],
  },
  bridal: {
    metal_purity: "22ct Gold (916 Hallmarked)",
    hallmark_text: "UK London Assay Office 916",
    metal: "22ct Bridal Gold",
    tags: ["22ct Gold", "Bridal Suite", "London Assay"],
  },
  rings: {
    metal_purity: "18ct Gold & Certified Diamonds",
    hallmark_text: "UK London Assay Office 750",
    metal: "18ct Gold / Platinum",
    tags: ["Certified Diamonds", "London Assay", "Hayes Workshop"],
  },
  "polki-heritage": {
    metal_purity: "22ct Antique Gold & Uncut Polki",
    hallmark_text: "UK London Assay Office 916",
    metal: "22ct Gold & Syndicate Polki",
    tags: ["Uncut Polki", "22ct Gold", "Handcrafted"],
  },
  gemstones: {
    metal_purity: "Natural Gemstone Specimen",
    hallmark_text: "Atelier Certified Natural Gemstone",
    metal: "Natural Gemstone",
    tags: ["Natural Gemstone", "Hayes Atelier"],
  },
};

const PRESET_METALS = [
  "22ct Gold (916 Hallmarked)",
  "22ct Antique Gold & Uncut Polki",
  "18ct Gold & Certified Diamonds",
  "18ct White Gold (750) & 950 Platinum",
  "18ct Yellow Gold (750)",
  "24ct Pure Bullion Gold (999.9)",
  "14ct White & Rose Gold (585)",
  "Natural Gemstone Specimen",
  "custom",
];

const PRESET_HALLMARKS = [
  "UK London Assay Office 916",
  "UK Birmingham Assay Office 916",
  "UK London Assay Office 750",
  "UK London Assay Office 999.9 (Pure 24ct)",
  "Atelier Certified Natural Gemstone",
  "custom",
];

const PRESET_PRICE_NOTES = [
  "Direct Workshop Consultation • In-House Hayes Atelier",
  "Direct Workshop Consultation • Bespoke Suite",
  "Workshop Weighed • Live Spot Bullion Rate",
  "Price on Application • High Jewellery Suite",
  "custom",
];

const QUICK_TAG_PRESETS = [
  "22ct Gold",
  "Kara / Bangle",
  "Diamond Cut",
  "London Assay",
  "Hayes Workshop",
  "Natural Gemstone",
  "Uncut Polki",
  "Bridal Suite",
  "Men's Jewellery",
  "Handcrafted",
];

/**
 * Compresses large phone photos client-side to crisp JPEG (~120–250KB)
 * so uploads take < 1 second and never exceed serverless limits.
 */
async function compressImageForUpload(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") {
    return file;
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const MAX_DIM = 1600;
      let { width, height } = img;
      if (width > MAX_DIM || height > MAX_DIM) {
        if (width >= height) {
          height = Math.round((height * MAX_DIM) / width);
          width = MAX_DIM;
        } else {
          width = Math.round((width * MAX_DIM) / height);
          height = MAX_DIM;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "") || "piece";
          resolve(new File([blob], `${baseName}.jpg`, { type: "image/jpeg" }));
        },
        "image/jpeg",
        0.86
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

function createFreshPiece(category = "karas"): PiecePayload {
  const defaults = CATEGORY_DEFAULTS[category] || CATEGORY_DEFAULTS.karas;
  return {
    id: `piece-${Date.now()}`,
    title: "",
    category,
    metal_purity: defaults.metal_purity,
    hallmark_text: defaults.hallmark_text,
    description: "",
    price_note: "Direct Workshop Consultation • In-House Hayes Atelier",
    price_on_request: true,
    price_amount: null,
    media_type: "image",
    thumbnail_url: "",
    video_url: "",
    gallery_images: [],
    stock_quantity: 1,
    stock_status: "available",
    is_featured: false,
    is_masterpiece_slider: false,
    is_ribbon_piece: false,
    is_published: true,
    specs: {
      weight: "",
      carat: "",
      metal: defaults.metal,
      craftsmanship: "In-House Hayes Handcrafted",
    },
    tags: [...defaults.tags],
  };
}

export function PieceForm({ initialData, isNew = false }: PieceFormProps) {
  const router = useRouter();
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const [loading, setLoading] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadProgressText, setUploadProgressText] = useState("");
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(!isNew);

  const [formData, setFormData] = useState<PiecePayload>(
    initialData || createFreshPiece("karas")
  );

  const isPresetCategory = PRIMARY_CATEGORIES.some(
    (c) => c.value === formData.category && c.value !== "custom"
  );
  const [categoryMode, setCategoryMode] = useState<string>(
    isPresetCategory ? formData.category : "custom"
  );
  const [customCategoryInput, setCustomCategoryInput] = useState<string>(
    isPresetCategory ? "" : formData.category
  );

  const isPresetMetal = PRESET_METALS.includes(formData.metal_purity);
  const [metalMode, setMetalMode] = useState<string>(
    isPresetMetal ? formData.metal_purity : "custom"
  );
  const [customMetalInput, setCustomMetalInput] = useState<string>(
    isPresetMetal ? "" : formData.metal_purity
  );

  const isPresetHallmark = PRESET_HALLMARKS.includes(formData.hallmark_text);
  const [hallmarkMode, setHallmarkMode] = useState<string>(
    isPresetHallmark ? formData.hallmark_text : "custom"
  );
  const [customHallmarkInput, setCustomHallmarkInput] = useState<string>(
    isPresetHallmark ? "" : formData.hallmark_text
  );

  const [newTag, setNewTag] = useState("");

  // All uploaded photos (primary first, followed by extra angles)
  const allPhotos = useMemo(() => {
    const list: string[] = [];
    if (formData.thumbnail_url) list.push(formData.thumbnail_url);
    (formData.gallery_images || []).forEach((url) => {
      if (url && !list.includes(url)) list.push(url);
    });
    return list;
  }, [formData.thumbnail_url, formData.gallery_images]);

  const previewPiece: CollectionItem = useMemo(
    () => ({
      id: formData.id,
      title: formData.title.trim() || "Untitled Bespoke Piece",
      category: formData.category,
      metalPurity: formData.metal_purity,
      hallmarkText: formData.hallmark_text,
      description:
        formData.description.trim() ||
        `Handcrafted ${formData.title.trim() || "bespoke jewellery piece"} from our Hayes workshop on Uxbridge Road.`,
      priceNote: formData.price_note,
      mediaType: formData.video_url?.trim() ? "video" : "image",
      thumbnailUrl: formData.thumbnail_url,
      videoUrl: formData.video_url?.trim() || undefined,
      galleryImages: allPhotos,
      stockStatus: formData.stock_status,
      isPublished: formData.is_published,
      tags: formData.tags,
      specs: formData.specs,
    }),
    [formData, allPhotos]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showPreviewModal) {
        setShowPreviewModal(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showPreviewModal]);

  const handleChange = (
    field: keyof PiecePayload,
    value: string | number | boolean | null
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSpecChange = (key: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      specs: { ...prev.specs, [key]: value },
    }));
  };

  const handleCategorySelect = (val: string) => {
    setCategoryMode(val);
    if (val === "custom") {
      setFormData((prev) => ({
        ...prev,
        category: customCategoryInput.trim() || "bespoke",
      }));
      return;
    }

    const defaults = CATEGORY_DEFAULTS[val];
    setFormData((prev) => ({
      ...prev,
      category: val,
      ...(isNew && defaults
        ? {
            metal_purity: defaults.metal_purity,
            hallmark_text: defaults.hallmark_text,
            specs: { ...prev.specs, metal: defaults.metal },
            tags: [...defaults.tags],
          }
        : {}),
    }));
    if (isNew && defaults) {
      setMetalMode(defaults.metal_purity);
      setHallmarkMode(defaults.hallmark_text);
    }
  };

  // UPLOAD PHOTO(S) OR VIDEO(S) DIRECTLY TO SUPABASE STORAGE (UP TO 50MB, ANY FORMAT)
  const uploadFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) => detectMediaKind(f) !== "unknown");
    if (fileArray.length === 0) {
      setErrorMessage(
        "Please choose a photo (JPG, PNG, WebP, HEIC, AVIF) or video (MP4, MOV, WebM)."
      );
      return;
    }

    setUploadingPhoto(true);
    setErrorMessage("");

    try {
      const uploadedImages: string[] = [];
      let uploadedVideoUrl: string | null = null;

      for (let i = 0; i < fileArray.length; i++) {
        setUploadProgressText(
          fileArray.length > 1
            ? `Uploading ${i + 1} of ${fileArray.length} to cloud storage...`
            : "Uploading to cloud storage..."
        );
        const result = await uploadMediaFile(fileArray[i]);
        if (result.mediaType === "video") {
          uploadedVideoUrl = result.url;
        } else {
          uploadedImages.push(result.url);
        }
      }

      setFormData((prev) => {
        const existingGallery = prev.gallery_images || [];
        const primary = prev.thumbnail_url || uploadedImages[0] || "";
        const mergedGallery = Array.from(
          new Set([primary, ...existingGallery, ...uploadedImages].filter(Boolean))
        );
        const finalVideo = uploadedVideoUrl || prev.video_url || "";
        return {
          ...prev,
          thumbnail_url: primary,
          gallery_images: mergedGallery,
          video_url: finalVideo,
          media_type: finalVideo ? "video" : "image",
        };
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to upload file.";
      setErrorMessage(msg);
    } finally {
      setUploadingPhoto(false);
      setUploadProgressText("");
      if (photoInputRef.current) photoInputRef.current.value = "";
    }
  };

  // UPLOAD OPTIONAL VIDEO REEL (DIRECT TO SUPABASE STORAGE, UP TO 50MB)
  const handleVideoUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingVideo(true);
    setErrorMessage("");
    try {
      const result = await uploadMediaFile(file);
      setFormData((prev) => ({
        ...prev,
        video_url: result.url,
        media_type: "video",
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to upload video.";
      setErrorMessage(msg);
    } finally {
      setUploadingVideo(false);
      if (videoInputRef.current) videoInputRef.current.value = "";
    }
  };

  const handleSetMainPhoto = (url: string) => {
    setFormData((prev) => ({
      ...prev,
      thumbnail_url: url,
    }));
  };

  const handleRemovePhoto = (urlToRemove: string) => {
    setFormData((prev) => {
      const remaining = (prev.gallery_images || []).filter((u) => u !== urlToRemove);
      const nextPrimary =
        prev.thumbnail_url === urlToRemove ? remaining[0] || "" : prev.thumbnail_url;
      return {
        ...prev,
        thumbnail_url: nextPrimary,
        gallery_images: remaining,
      };
    });
  };

  const handleToggleTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const handleAddCustomTag = () => {
    const trimmed = newTag.trim();
    if (trimmed && !formData.tags.includes(trimmed)) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, trimmed] }));
      setNewTag("");
    }
  };

  // SUBMIT (Publish Live, Publish & Add Next, or Save Draft)
  const handleSubmit = async (publishLive: boolean, addAnother = false) => {
    const cleanTitle = formData.title.trim();
    if (!cleanTitle) {
      setErrorMessage("Please enter a Piece Name (e.g. Men's Diamond Cut Kara).");
      return;
    }
    if (!formData.thumbnail_url.trim() && !formData.video_url?.trim()) {
      setErrorMessage("Please upload at least one photo or video of this piece first.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const autoDescription =
        formData.description.trim() ||
        `Handcrafted ${cleanTitle} from Niraj Jewellers Ltd, 136 Uxbridge Road, Hayes. Available for private viewing at our London atelier.`;

      const payload: PiecePayload = {
        ...formData,
        title: cleanTitle,
        description: autoDescription,
        media_type: formData.video_url?.trim() ? "video" : "image",
        gallery_images: allPhotos,
        is_published: publishLive,
      };

      if (isNew) {
        const res = await createPieceAction(payload);
        if (res.error) {
          setErrorMessage(res.error);
        } else if (addAnother) {
          setSuccessMessage(`✓ "${cleanTitle}" is LIVE! Drop your next photo below.`);
          setFormData(createFreshPiece(formData.category));
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          setSuccessMessage(`✓ "${cleanTitle}" published live to your website!`);
          setTimeout(() => {
            router.push("/admin");
            router.refresh();
          }, 900);
        }
      } else {
        const res = await updatePieceAction(payload);
        if (res.error) {
          setErrorMessage(res.error);
        } else {
          setSuccessMessage(
            publishLive
              ? "✓ Live on website! Changes saved."
              : "✓ Saved as hidden draft."
          );
          router.refresh();
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to save piece.";
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleArchive = async () => {
    if (
      !confirm(
        `Archive "${formData.title}"? It will be hidden from the public website, but kept safely in the admin dashboard.`
      )
    ) {
      return;
    }

    setLoading(true);
    try {
      const res = await deletePieceAction(formData.id);
      if (res && "error" in res && res.error) {
        setErrorMessage(res.error);
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to archive piece.");
      setLoading(false);
    }
  };

  const handlePermanentDelete = async () => {
    if (
      !confirm(
        `PERMANENTLY DELETE "${formData.title}"?\n\nThis completely removes the piece from BOTH the live website and the admin dashboard. This cannot be undone.`
      )
    ) {
      return;
    }

    setLoading(true);
    try {
      const res = await permanentlyDeletePieceAction(formData.id);
      if (res && "error" in res && res.error) {
        setErrorMessage(res.error);
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to permanently delete piece."
      );
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full space-y-5 pb-28 sm:pb-12">
      {/* 1. Top Sticky Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8DEC8]">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/admin"
            className="w-9 h-9 rounded-full bg-white border border-[#E8DEC8] hover:border-[#996515] flex items-center justify-center text-[#141416] transition-colors shrink-0 shadow-2xs"
            aria-label="Back to Vault"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#141416] truncate">
              {isNew ? "Add New Piece" : "Edit Piece"}
            </h1>
            <p className="text-xs text-[#5A5960] truncate">
              {isNew
                ? "Upload photo → Enter title → Pick category → Publish Live"
                : formData.title}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowPreviewModal(true)}
            className="px-3.5 py-2.5 rounded-xl border border-[#E8DEC8] bg-white hover:border-[#996515] text-xs font-semibold text-[#141416] flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#8C6212]" />
            <span>Preview Modal</span>
          </button>

          {isNew && (
            <button
              type="button"
              disabled={loading || uploadingPhoto || uploadingVideo}
              onClick={() => handleSubmit(true, true)}
              className="px-4 py-2.5 rounded-xl bg-[#141416] hover:bg-[#2C2C32] disabled:opacity-50 text-white text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Publish &amp; Add Next</span>
            </button>
          )}

          <button
            type="button"
            disabled={loading || uploadingPhoto || uploadingVideo}
            onClick={() => handleSubmit(true, false)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8C6212] to-[#B0832D] hover:from-[#704E0D] hover:to-[#996515] disabled:opacity-50 text-white text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>{loading ? "Saving..." : "Publish Live"}</span>
          </button>
        </div>
      </div>

      {/* Status Alerts */}
      {successMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 2. STEP 1: PHOTO UPLOAD (Drag & Drop or Tap from Phone/Computer) */}
      <div className="p-5 sm:p-6 bg-white border border-[#E8DEC8] rounded-2xl shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-base font-bold text-[#141416] flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#8C6212]" />
              <span>1. Piece Photos</span>
            </h2>
            <p className="text-[11px] text-[#7A705E] mt-0.5">
              Tap or drag photos directly from WhatsApp, iPhone, or your computer. Multiple angles supported.
            </p>
          </div>
          {allPhotos.length > 0 && (
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              {allPhotos.length} {allPhotos.length === 1 ? "photo" : "photos"} ready
            </span>
          )}
        </div>

        {/* Hidden file inputs */}
        <input
          ref={photoInputRef}
          type="file"
          accept="image/*,video/*,.heic,.heif,.avif,.webp,.jpg,.jpeg,.png,.mp4,.mov,.m4v,.webm"
          multiple
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              uploadFiles(e.target.files);
            }
          }}
          className="hidden"
        />
        <input
          ref={videoInputRef}
          type="file"
          accept="video/*,.mp4,.mov,.m4v,.webm,.3gp"
          onChange={(e) => handleVideoUpload(e.target.files?.[0])}
          className="hidden"
        />

        {/* Drag & Drop / Tap Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
              uploadFiles(e.dataTransfer.files);
            }
          }}
          onClick={() => !uploadingPhoto && photoInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all cursor-pointer ${
            isDragging
              ? "border-[#996515] bg-[#FAF5E8]"
              : "border-[#D4AF37]/60 bg-[#FAF9F5] hover:border-[#996515] hover:bg-[#FAF5E8]/50"
          }`}
        >
          {uploadingPhoto ? (
            <div className="flex flex-col items-center justify-center gap-2 py-2">
              <Loader2 className="w-7 h-7 text-[#8C6212] animate-spin" />
              <span className="text-xs font-bold text-[#141416]">
                {uploadProgressText || "Uploading to showroom cloud..."}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-full bg-white border border-[#E8DEC8] flex items-center justify-center text-[#8C6212] shadow-xs">
                <ImageIcon className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold text-[#141416]">
                {allPhotos.length > 0
                  ? "Tap or drop to add more photos or video"
                  : "Tap to choose photo(s) or video — or drag & drop here"}
              </span>
              <span className="text-[11px] text-[#7A705E]">
                All formats supported (JPG, PNG, WebP, HEIC, AVIF, MP4, MOV · up to 50MB)
              </span>
            </div>
          )}
        </div>

        {/* Uploaded Photos Grid */}
        {allPhotos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {allPhotos.map((url, idx) => {
              const isMain = url === formData.thumbnail_url;
              return (
                <div
                  key={`${url}-${idx}`}
                  className={`relative rounded-xl overflow-hidden border bg-[#FAF9F5] group ${
                    isMain
                      ? "border-[#996515] ring-2 ring-[#996515]/25"
                      : "border-[#E8DEC8]"
                  }`}
                >
                  <div className="relative aspect-square w-full">
                    <Image
                      src={url}
                      alt={`Piece photo ${idx + 1}`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>

                  {isMain ? (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#141416]/90 text-[#F3D58D] text-[10px] font-bold flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      Main
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSetMainPhoto(url)}
                      className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[#141416] hover:bg-[#141416] hover:text-white text-[10px] font-semibold border border-[#E8DEC8] cursor-pointer"
                    >
                      Set Main
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(url)}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/75 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                    title="Remove photo"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Optional Video Reel Upload Strip */}
        <div className="pt-2 border-t border-[#E8DEC8]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs text-[#5A5960]">
            <Video className="w-4 h-4 text-[#8C6212] shrink-0" />
            <span>
              {formData.video_url
                ? "Video reel attached (plays inside the piece modal)"
                : "Optional: attach a short MP4 video reel"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {formData.video_url && (
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    video_url: "",
                    media_type: "image",
                  }))
                }
                className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold cursor-pointer"
              >
                Remove Video
              </button>
            )}
            <button
              type="button"
              disabled={uploadingVideo}
              onClick={() => videoInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg border border-[#E8DEC8] bg-[#FAF9F5] hover:border-[#996515] text-xs font-semibold text-[#141416] flex items-center gap-1.5 cursor-pointer"
            >
              {uploadingVideo ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5 text-[#8C6212]" />
              )}
              <span>{uploadingVideo ? "Uploading Video..." : "Upload Video"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. STEP 2: TITLE, CATEGORY & OPTIONAL 1-LINE DESCRIPTION */}
      <div className="p-5 sm:p-6 bg-white border border-[#E8DEC8] rounded-2xl shadow-xs space-y-5">
        <h2 className="font-serif text-base font-bold text-[#141416] flex items-center gap-2 border-b border-[#E8DEC8]/60 pb-3">
          <Gem className="w-4 h-4 text-[#8C6212]" />
          <span>2. Title &amp; Category</span>
        </h2>

        {/* Piece Title */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4A52] mb-1.5">
            Piece Name *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="e.g. Men's Diamond Cut Kara"
            className="w-full h-12 px-4 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-sm font-medium text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none transition-colors"
          />
        </div>

        {/* Category Pills */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4A52] mb-2">
            Category *
          </label>
          <div className="flex flex-wrap gap-2">
            {PRIMARY_CATEGORIES.map((cat) => {
              const active = categoryMode === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => handleCategorySelect(cat.value)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#141416] text-[#FAF9F5] border-[#141416] shadow-xs"
                      : "bg-[#FAF9F5] text-[#4A4A52] border-[#E8DEC8] hover:border-[#996515]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {categoryMode === "custom" && (
            <input
              type="text"
              value={customCategoryInput}
              onChange={(e) => {
                setCustomCategoryInput(e.target.value);
                handleChange("category", e.target.value.trim().toLowerCase() || "bespoke");
              }}
              placeholder="Type custom category name..."
              className="mt-2.5 w-full h-11 px-4 rounded-xl border border-[#D4AF37] bg-white text-xs text-[#141416] focus:outline-none"
            />
          )}
        </div>

        {/* Optional Short Description */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4A52]">
              Description (Optional)
            </label>
            <span className="text-[11px] text-[#7A705E]">
              Leave blank to auto-generate a clean atelier description
            </span>
          </div>
          <textarea
            rows={2}
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Optional extra details (e.g. Heavy 22ct gold diamond-cut kara crafted in our Hayes workshop)."
            className="w-full p-3.5 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-xs text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none transition-colors leading-relaxed"
          />
        </div>
      </div>

      {/* 4. COLLAPSIBLE OPTIONAL SPECS (Weight, Purity, Hallmark, Price, Tags) */}
      <div className="bg-white border border-[#E8DEC8] rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowOptionalDetails(!showOptionalDetails)}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between text-left hover:bg-[#FAF9F5] transition-colors cursor-pointer"
        >
          <div>
            <span className="font-serif text-sm sm:text-base font-bold text-[#141416] block">
              3. Optional Details (Weight, Metal Purity, Hallmark, Tags)
            </span>
            <span className="text-[11px] text-[#7A705E] block mt-0.5">
              Already pre-filled with smart defaults ({formData.metal_purity}) — expand only if you want to customise.
            </span>
          </div>
          {showOptionalDetails ? (
            <ChevronUp className="w-5 h-5 text-[#8C6212] shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#8C6212] shrink-0" />
          )}
        </button>

        {showOptionalDetails && (
          <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#E8DEC8]/70 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Weight */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A52] mb-1.5">
                  Weight (Optional)
                </label>
                <input
                  type="text"
                  value={formData.specs.weight || ""}
                  onChange={(e) => handleSpecChange("weight", e.target.value)}
                  placeholder="e.g. 42.5g"
                  className="w-full h-11 px-4 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-xs text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none"
                />
              </div>

              {/* Carat */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A52] mb-1.5">
                  Carat / Gemstone Spec (Optional)
                </label>
                <input
                  type="text"
                  value={formData.specs.carat || ""}
                  onChange={(e) => handleSpecChange("carat", e.target.value)}
                  placeholder="e.g. 2.10ct Natural Diamond"
                  className="w-full h-11 px-4 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-xs text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none"
                />
              </div>

              {/* Metal Purity */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A52] mb-1.5">
                  Metal &amp; Purity
                </label>
                <select
                  value={metalMode}
                  onChange={(e) => {
                    const v = e.target.value;
                    setMetalMode(v);
                    if (v !== "custom") handleChange("metal_purity", v);
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-xs text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none"
                >
                  {PRESET_METALS.map((m) => (
                    <option key={m} value={m}>
                      {m === "custom" ? "+ Custom Metal / Purity..." : m}
                    </option>
                  ))}
                </select>
                {metalMode === "custom" && (
                  <input
                    type="text"
                    value={customMetalInput}
                    onChange={(e) => {
                      setCustomMetalInput(e.target.value);
                      handleChange("metal_purity", e.target.value);
                    }}
                    placeholder="Type custom metal..."
                    className="mt-2 w-full h-10 px-3.5 rounded-xl border border-[#D4AF37] bg-white text-xs"
                  />
                )}
              </div>

              {/* Hallmark */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A52] mb-1.5">
                  Official Hallmark
                </label>
                <select
                  value={hallmarkMode}
                  onChange={(e) => {
                    const v = e.target.value;
                    setHallmarkMode(v);
                    if (v !== "custom") handleChange("hallmark_text", v);
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-xs text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none"
                >
                  {PRESET_HALLMARKS.map((h) => (
                    <option key={h} value={h}>
                      {h === "custom" ? "+ Custom Hallmark..." : h}
                    </option>
                  ))}
                </select>
                {hallmarkMode === "custom" && (
                  <input
                    type="text"
                    value={customHallmarkInput}
                    onChange={(e) => {
                      setCustomHallmarkInput(e.target.value);
                      handleChange("hallmark_text", e.target.value);
                    }}
                    placeholder="Type custom hallmark..."
                    className="mt-2 w-full h-10 px-3.5 rounded-xl border border-[#D4AF37] bg-white text-xs"
                  />
                )}
              </div>

              {/* Price Note */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A52] mb-1.5">
                  Price Display Note
                </label>
                <select
                  value={
                    PRESET_PRICE_NOTES.includes(formData.price_note)
                      ? formData.price_note
                      : "custom"
                  }
                  onChange={(e) => {
                    if (e.target.value !== "custom") {
                      handleChange("price_note", e.target.value);
                    }
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-xs text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none"
                >
                  {PRESET_PRICE_NOTES.map((p) => (
                    <option key={p} value={p}>
                      {p === "custom" ? "+ Custom Price Note..." : p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Stock Status */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A52] mb-1.5">
                  Showroom Status
                </label>
                <select
                  value={formData.stock_status}
                  onChange={(e) =>
                    handleChange(
                      "stock_status",
                      e.target.value as PiecePayload["stock_status"]
                    )
                  }
                  className="w-full h-11 px-3.5 rounded-xl border border-[#E8DEC8] bg-[#FAF9F5] text-xs text-[#141416] focus:bg-white focus:border-[#996515] focus:outline-none"
                >
                  <option value="available">✓ In Hayes Showroom (Available)</option>
                  <option value="made-to-order">⏳ Made to Order (Bespoke)</option>
                  <option value="reserved">🔒 Reserved for Viewing</option>
                  <option value="sold">✕ Sold</option>
                </select>
              </div>
            </div>

            {/* Search Tags */}
            <div className="space-y-2.5 pt-2 border-t border-[#E8DEC8]/60">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A4A52] flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-[#8C6212]" />
                <span>Search Tags</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TAG_PRESETS.map((tag) => {
                  const active = formData.tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleToggleTag(tag)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer border ${
                        active
                          ? "bg-[#141416] text-white border-[#141416]"
                          : "bg-[#FAF9F5] text-[#5A5960] border-[#E8DEC8] hover:border-[#996515]"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {tag}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomTag();
                    }
                  }}
                  placeholder="Add custom search tag..."
                  className="flex-1 h-9 px-3 rounded-lg border border-[#E8DEC8] bg-[#FAF9F5] text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddCustomTag}
                  className="px-3 h-9 rounded-lg bg-[#141416] text-white text-xs font-semibold cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. ARCHIVE & PERMANENT DELETE DANGER ZONE (Existing Pieces Only) */}
      {!isNew && (
        <div className="p-5 bg-red-50/50 border border-red-200 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
              Archive Piece
            </h3>
            <p className="text-[11px] text-[#5A5960] leading-relaxed">
              Hides this piece from public view while keeping it preserved in the admin dashboard.
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={handleArchive}
              className="w-full py-2.5 rounded-xl border border-amber-300 bg-white text-amber-800 hover:bg-amber-50 disabled:opacity-50 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5" />
              <span>Archive Piece</span>
            </button>
          </div>

          <div className="space-y-2 sm:border-l sm:border-red-200/80 sm:pl-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-red-800">
              Delete Piece Permanently
            </h3>
            <p className="text-[11px] text-red-700 leading-relaxed">
              Permanently removes this piece from both the live website and the admin dashboard.
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={handlePermanentDelete}
              className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Piece</span>
            </button>
          </div>
        </div>
      )}

      {/* 6. Live Visual Preview Modal (Exact Customer Dossier View) */}
      {showPreviewModal && (
        <ShowroomDossierModal
          isOpen={showPreviewModal}
          onClose={() => setShowPreviewModal(false)}
          piece={previewPiece}
        />
      )}
    </div>
  );
}
