"use client";

import React from "react";
import Link from "next/link";
import { COLLECTIONS_DATA, CollectionItem } from "@/data/collections-data";
import { ArrowRight } from "lucide-react";

interface ProductGridProps {
  onSelectPiece: (piece: CollectionItem) => void;
  pieces?: CollectionItem[];
}

// Permanent 3 flagship pieces displayed on the landing page (5ct Diamond Halo Ring, Bridal Set, Screw-Fitted Kangans)
const PERMANENT_LANDING_IDS = [
  "nj-100-5ct-round-brilliant-diamond-halo-ring",
  "nj-42-handmade-indian-filigree-cz-heavy-necklace-set",
  "nj-02-ball-screw-fitted-kangan-design-1",
];

export function ProductGrid({ onSelectPiece, pieces }: ProductGridProps) {
  const allPieces = pieces || [];
  const pinnedPieces = PERMANENT_LANDING_IDS.map((id) =>
    allPieces.find((item) => item.id === id)
  ).filter((item): item is CollectionItem => Boolean(item));

  // If all 3 permanent pieces exist, lock them in order; otherwise fill remaining slots from vault
  const featuredPieces: CollectionItem[] =
    pinnedPieces.length === 3
      ? pinnedPieces
      : [
          ...pinnedPieces,
          ...allPieces.filter((p) => !pinnedPieces.some((x) => x.id === p.id)),
        ].slice(0, 3);

  return (
    <section id="vault" className="w-full bg-[#FAF9F5] border-b border-[#E7E2DA] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E7E2DA] pb-8 mb-12 gap-6">
          <div>
            <p className="text-xs font-sans uppercase tracking-[0.25em] text-[#8C6212] font-semibold mb-2">
              Hayes Showroom Signatures
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#141416] tracking-tight">
              Signature Gold, Diamond &amp; Bridal Creations
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#57534E] max-w-md leading-relaxed">
            Three hallmark pieces representing our Hayes showroom — from bespoke 5-carat diamond rings and bridal filigree necklace sets to screw-fitted 22ct kangans, each stamped by the UK London Assay Office.
          </p>
        </div>

        {/* 3-Column Hairline Architectural Grid */}
        {featuredPieces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E7E2DA]">
            {featuredPieces.map((item, index) => {
              const massText = item.specs.weight || item.specs.carat || "London Assay Hallmarked";
              const preferStillHero = Boolean(item.thumbnailUrl && item.galleryImages && item.galleryImages.length > 1);
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectPiece(item)}
                  className="group border-r border-b border-[#E7E2DA] bg-white p-6 sm:p-7 flex flex-col justify-between hover:bg-[#FAF9F5] transition-colors cursor-pointer relative"
                >
                  <div>
                    {/* Card Header: Category & Benchmark Number */}
                    <div className="flex items-center justify-between font-sans text-xs tracking-wider text-[#7A705E] mb-4">
                      <span className="uppercase text-[#8C6212] font-semibold">
                        {item.metalPurity.split("(")[0].trim().toUpperCase()}
                      </span>
                      <span className="text-[#A89F91] text-[11px]">Piece 0{index + 1}</span>
                    </div>

                    {/* Looping Video Showcase or Studio Still Hero */}
                    <div className="relative aspect-square w-full mb-5 overflow-hidden bg-[#0E0D0C] border border-[#E7E2DA]/60">
                      {item.videoUrl && !preferStillHero ? (
                        <video
                          src={item.videoUrl}
                          poster={item.thumbnailUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <img
                          src={item.thumbnailUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      )}

                      {/* Subtle Hover Inspect Tag */}
                      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-[#141416]/90 backdrop-blur-md text-[#FAF9F5] px-3.5 py-1.5 font-sans text-[11px] tracking-wider uppercase font-semibold">
                        Inspect Dossier ⊙
                      </div>
                    </div>

                    {/* Clean Metadata: Title & Concise Artisan Description */}
                    <div className="space-y-2">
                      <div className="font-sans text-xs text-[#7A705E]">
                        {item.metalPurity} · <strong className="text-[#141416] font-semibold">{massText}</strong>
                      </div>

                      <h3 className="font-serif text-xl font-normal text-[#141416] group-hover:text-[#996515] transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="font-sans text-xs text-[#57534E] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Specs Footer */}
                  <div className="mt-6 pt-4 border-t border-[#E7E2DA] flex items-center justify-between font-sans text-xs">
                    <span className="text-[#78716C] font-medium text-xs">
                      Hayes Workshop
                    </span>
                    <span className="text-[#996515] text-xs font-semibold uppercase tracking-wider group-hover:text-[#141416] transition-colors">
                      Reserve Bench Viewing →
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="border border-[#E7E2DA] bg-white p-10 sm:p-14 text-center space-y-3">
            <p className="text-xs font-sans uppercase tracking-[0.25em] text-[#8C6212] font-semibold">
              Fresh Showroom Vault Updating
            </p>
            <h3 className="font-serif text-2xl text-[#141416]">
              New Bespoke Creations Arriving Shortly
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#57534E] max-w-lg mx-auto leading-relaxed">
              Our Hayes atelier is currently curating and photographing our latest handcrafted 22ct gold, bridal, diamond, and natural gemstone pieces. Visit 136 Uxbridge Road or message us on WhatsApp for a private viewing.
            </p>
          </div>
        )}

        {/* Complete Vault Link Button */}
        <div className="mt-12 text-center border-t border-[#E7E2DA] pt-10">
          <div className="max-w-xl mx-auto space-y-4">
            <span className="font-sans text-xs tracking-widest uppercase text-[#8C6212] font-semibold block">
              The Atelier Vault
            </span>
            <Link
              href="/collections"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#141416] hover:bg-[#996515] text-[#FAF9F5] font-sans text-xs tracking-widest uppercase font-semibold transition-all duration-300 shadow-sm group min-h-[46px]"
            >
              <span>
                {allPieces.length > 0
                  ? `View Complete ${allPieces.length}-Piece Showroom Vault`
                  : "View Showroom Vault"}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-xs font-sans text-[#78716C] leading-relaxed">
              Explore our full collection of 22ct gold karas, kangans, bangles, bridal necklace sets, earrings, and bespoke commissions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
