import fs from "fs";
import path from "path";
import { CollectionItem, COLLECTIONS_DATA } from "@/data/collections-data";
import type { PiecePayload } from "@/app/admin/actions";

const STORE_PATH = path.join(process.cwd(), "data", "collections-store.json");

/**
 * Resilient Vault Store
 * Serves as the high-speed local and production single source of truth.
 * Reads from data/collections-store.json which is kept in sync with the admin dashboard.
 */
export function getStoreCollections(includeUnpublished = false): CollectionItem[] {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      fs.writeFileSync(STORE_PATH, JSON.stringify(COLLECTIONS_DATA, null, 2), "utf8");
      return includeUnpublished
        ? COLLECTIONS_DATA
        : COLLECTIONS_DATA.filter((p) => p.isPublished !== false);
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const items = JSON.parse(raw) as CollectionItem[];
    if (!Array.isArray(items) || items.length === 0) {
      return includeUnpublished
        ? COLLECTIONS_DATA
        : COLLECTIONS_DATA.filter((p) => p.isPublished !== false);
    }
    return includeUnpublished
      ? items
      : items.filter((p) => p.isPublished !== false);
  } catch (err) {
    console.error("Failed to read collections store, falling back to static collections data:", err);
    return includeUnpublished
      ? COLLECTIONS_DATA
      : COLLECTIONS_DATA.filter((p) => p.isPublished !== false);
  }
}

export function getStorePieceById(id: string): CollectionItem | null {
  const pieces = getStoreCollections(true);
  return pieces.find((p) => p.id === id) || null;
}

export function saveStorePiece(payload: PiecePayload): { success: boolean; error?: string } {
  try {
    const pieces = getStoreCollections(true);
    const existingIndex = pieces.findIndex((p) => p.id === payload.id);

    const updatedItem: CollectionItem = {
      id: payload.id,
      title: payload.title.trim(),
      category: payload.category,
      metalPurity: payload.metal_purity,
      hallmarkText: payload.hallmark_text,
      description: payload.description,
      priceNote: payload.price_note,
      mediaType: payload.media_type,
      thumbnailUrl: payload.thumbnail_url,
      videoUrl: payload.video_url?.trim() || undefined,
      galleryImages:
        payload.gallery_images && payload.gallery_images.length > 0
          ? payload.gallery_images
          : [payload.thumbnail_url],
      stockStatus: payload.stock_status,
      isPublished: payload.is_published,
      tags: payload.tags || [],
      specs: {
        weight: payload.specs.weight,
        carat: payload.specs.carat,
        metal: payload.specs.metal,
        craftsmanship: payload.specs.craftsmanship,
      },
    };

    if (existingIndex >= 0) {
      pieces[existingIndex] = updatedItem;
    } else {
      pieces.unshift(updatedItem);
    }

    fs.writeFileSync(STORE_PATH, JSON.stringify(pieces, null, 2), "utf8");
    return { success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to persist piece to store";
    console.error("saveStorePiece error:", msg);
    return { success: false, error: msg };
  }
}

export function deleteStorePiece(id: string): { success: boolean; error?: string } {
  try {
    const pieces = getStoreCollections(true);
    const existingIndex = pieces.findIndex((p) => p.id === id);
    if (existingIndex >= 0) {
      // Soft archive: set isPublished to false
      pieces[existingIndex].isPublished = false;
      fs.writeFileSync(STORE_PATH, JSON.stringify(pieces, null, 2), "utf8");
    }
    return { success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to archive piece in store";
    return { success: false, error: msg };
  }
}

export function permanentlyDeleteStorePiece(id: string): { success: boolean; error?: string } {
  try {
    const pieces = getStoreCollections(true);
    const remaining = pieces.filter((p) => p.id !== id);
    fs.writeFileSync(STORE_PATH, JSON.stringify(remaining, null, 2), "utf8");
    return { success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to permanently delete piece from store";
    return { success: false, error: msg };
  }
}
