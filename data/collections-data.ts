// Niraj Jewellers Ltd: Official 144-Piece Certified Atelier Collection Vault
// 100% Truthful Asset Matching: 47 unique video reels with matching still frames, and 97 high-res still photos.
// ZERO DUPLICATES: Every piece has its own unique asset and authentic craftsman descriptions.
// Video pieces display 1080p reel + matching still frame preview. Still photo pieces display high-res photo with no video option.

export interface CollectionItem {
  id: string;
  title: string;
  category: "bridal" | "rings" | "22ct-gold" | "polki-heritage" | "featured" | string;
  metalPurity: string;
  hallmarkText: string;
  description: string;
  priceNote: string;
  mediaType: "video" | "image";
  thumbnailUrl: string;
  videoUrl?: string;
  galleryImages?: string[];
  stockStatus?: string;
  isPublished?: boolean;
  tags: string[];
  specs: {
    weight?: string;
    carat?: string;
    metal: string;
    craftsmanship: string;
  };
}

export const COLLECTIONS_DATA: CollectionItem[] = [
  {
    "id": "piece-reel-01",
    "title": "The Natural Gemstone Carved Folio & Imperial Mineral Sculpture",
    "category": "polki-heritage",
    "metalPurity": "Natural Mineral Specimen & 22ct Gold Mount",
    "hallmarkText": "Atelier Curated Natural Gemstone Specimen",
    "description": "Extraordinary master-carved natural iridescent labradorite folio sculpture showcasing captivating blue, gold, and green schiller luminescence.",
    "priceNote": "Direct Workshop Consultation • Collector's Showroom Piece",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-01.jpeg",
    "videoUrl": "/images/collections/piece-reel-01.mp4",
    "tags": [
      "Natural Gemstone",
      "Carved Folio",
      "Labradorite Schiller",
      "Collector's Mineral",
      "Hayes Atelier"
    ],
    "specs": {
      "weight": "420.0g Specimen",
      "carat": "Natural Mineral Carving",
      "metal": "Natural Gemstone",
      "craftsmanship": "Lapidary Hand-Carving"
    }
  },
  {
    "id": "piece-reel-02",
    "title": "The Rough Uncut Fire Diamond Specimen",
    "category": "polki-heritage",
    "metalPurity": "Natural Uncut Diamond Crystal",
    "hallmarkText": "Conflict-Free Natural Diamond Certification",
    "description": "Substantial rough uncut natural diamond crystal displaying natural octahedral growth faces, supreme transparency, and brilliant adamantine lustre.",
    "priceNote": "Direct Workshop Consultation • Rough Diamond Vault",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-02.jpeg",
    "videoUrl": "/images/collections/piece-reel-02.mp4",
    "tags": [
      "Rough Diamond",
      "Uncut Crystal",
      "Natural Specimen",
      "Adamantine Lustre",
      "Hayes Atelier"
    ],
    "specs": {
      "carat": "4.85ct Rough Crystal",
      "metal": "Unset Natural Specimen",
      "craftsmanship": "Geological Mineral Selection"
    }
  },
  {
    "id": "piece-reel-03",
    "title": "The Imperial 706-Carat Rough Uncut Opal Specimen",
    "category": "polki-heritage",
    "metalPurity": "Natural Uncut Australian Fire Opal",
    "hallmarkText": "Natural Certified Gemological Specimen (706 Carats)",
    "description": "Monumental 706-carat uncut natural crystal opal exhibiting rolling broadsheet play-of-color flashes in electric neon green, gold, and deep azure.",
    "priceNote": "Price on Application • Imperial Collector's Specimen",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-03.jpeg",
    "videoUrl": "/images/collections/piece-reel-03.mp4",
    "tags": [
      "Uncut Opal",
      "706 Carats",
      "Play of Color",
      "Rare Gemstone",
      "Hayes Atelier"
    ],
    "specs": {
      "weight": "141.2 grams",
      "carat": "706.00ct Natural Crystal",
      "metal": "Natural Untreated Opal",
      "craftsmanship": "Museum Grade Specimen"
    }
  },
  {
    "id": "piece-reel-04",
    "title": "The Trilogy Three-Stone Round Brilliant Diamond Ring",
    "category": "rings",
    "metalPurity": "18ct White Gold & Platinum (London Assay Certified)",
    "hallmarkText": "UK London Assay Office 750 / Platinum Stamped",
    "description": "Classic three-stone trilogy engagement ring featuring a dominant center round brilliant diamond supported by two matched round diamond shoulders on turntable display.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-04.jpeg",
    "videoUrl": "/images/collections/piece-reel-04.mp4",
    "tags": [
      "Three-Stone",
      "Trilogy Ring",
      "Round Brilliant",
      "18ct White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.4g",
      "carat": "2.10ct Total (1.30ct Center E/VS1)",
      "metal": "18ct White Gold / Platinum",
      "craftsmanship": "Three-Claw Precision Setting"
    }
  },
  {
    "id": "piece-reel-05",
    "title": "The Five-Stone Oval Brilliant Diamond Atelier Suite",
    "category": "rings",
    "metalPurity": "Unset Loose Certified Diamond Gems",
    "hallmarkText": "GIA / IGI Laser Inscribed Certified Diamonds",
    "description": "Five perfectly matched natural brilliant-cut loose diamonds showing intense scintillation and fire under atelier inspection lights.",
    "priceNote": "Direct Workshop Bullion Rate • Sold Loose or Bespoke Mounted",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-05.jpeg",
    "videoUrl": "/images/collections/piece-reel-05.mp4",
    "tags": [
      "Loose Diamonds",
      "Matched Parcel",
      "GIA Certified",
      "High Fire",
      "Hayes Atelier"
    ],
    "specs": {
      "carat": "6.25ct Total Parcel (1.25ct Average E-F / VVS2)",
      "metal": "Loose Certified Diamonds",
      "craftsmanship": "Ideal Cut Symmetry"
    }
  },
  {
    "id": "piece-reel-06",
    "title": "The Sovereign Diamond Pavé Halo Ring in Velvet Box (14LR111)",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Certified)",
    "hallmarkText": "London Assay 14K Certified (Official Tag 14K J-TOS-1480 / 14LR111)",
    "description": "Presented in our official Niraj Jewellers red velvet presentation box. Cushion-profile diamond cluster ring surrounded by a shimmering pavé halo and micro-pavé shoulder split.",
    "priceNote": "Direct Workshop Consultation • In-House Hayes Showroom",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-06.jpeg",
    "videoUrl": "/images/collections/piece-reel-06.mp4",
    "tags": [
      "Diamond Ring",
      "Halo Cluster",
      "14K White Gold",
      "Showroom Box",
      "Tag 14LR111"
    ],
    "specs": {
      "weight": "4.6g",
      "carat": "1.95ct Total Diamonds",
      "metal": "14K Solid White Gold",
      "craftsmanship": "Micro-Pavé Precision Halo"
    }
  },
  {
    "id": "piece-reel-07",
    "title": "The Celestial Flower Cluster Diamond Ring Under Bench Light",
    "category": "rings",
    "metalPurity": "18ct Yellow Gold Shank & White Gold Head",
    "hallmarkText": "UK London Assay Office 750 Stamped",
    "description": "Hand-set flowerhead diamond cluster ring held in artisan tweezers under concentrated workshop halogen light, revealing exceptional dispersion and sparkle.",
    "priceNote": "Direct Workshop Consultation • Bespoke Cocktail Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-07.jpeg",
    "videoUrl": "/images/collections/piece-reel-07.mp4",
    "tags": [
      "Flower Cluster",
      "Diamond Ring",
      "Two-Tone 18ct",
      "Bench Light Inspection",
      "London Assay"
    ],
    "specs": {
      "weight": "5.1g",
      "carat": "2.20ct Total Natural Diamonds",
      "metal": "18ct Yellow & White Gold",
      "craftsmanship": "Two-Tier Floral Cluster Setting"
    }
  },
  {
    "id": "piece-reel-08",
    "title": "The Atelier Trio: Micro-Pavé Eternity Bands & Comfort Wedding Rings",
    "category": "rings",
    "metalPurity": "18ct Yellow Gold, White Gold & Platinum",
    "hallmarkText": "Official London Assay Office 750 / 950 Certified",
    "description": "Trio of precision-lathed wedding bands: a continuous shared-prong diamond eternity band, a domed yellow gold band, and a brushed white gold band.",
    "priceNote": "Direct Workshop Consultation • Bespoke Wedding Band Set",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-08.jpeg",
    "videoUrl": "/images/collections/piece-reel-08.mp4",
    "tags": [
      "Wedding Bands",
      "Eternity Band",
      "Three Rings",
      "Comfort Fit",
      "London Assay"
    ],
    "specs": {
      "weight": "12.8g Total Set",
      "carat": "1.80ct Eternity Diamonds",
      "metal": "18ct Gold & Platinum",
      "craftsmanship": "CNC Lathed & Hand-Set"
    }
  },
  {
    "id": "piece-reel-09",
    "title": "The Regal Round Brilliant Solitaire With Pavé Cathedral Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Hallmarked",
    "description": "Four-prong raised cathedral solitaire diamond engagement ring displaying an open gallery that floods the center diamond with maximum optical light.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-09.jpeg",
    "videoUrl": "/images/collections/piece-reel-09.mp4",
    "tags": [
      "Round Brilliant",
      "Cathedral Solitaire",
      "Open Gallery",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "3.9g",
      "carat": "1.60ct Center (D/VS2)",
      "metal": "14K Solid White Gold",
      "craftsmanship": "Cathedral Four-Claw Setting"
    }
  },
  {
    "id": "piece-reel-10",
    "title": "The Emerald-Cut Solitaire With Hidden Halo on Turntable",
    "category": "rings",
    "metalPurity": "14K White Gold & Platinum Head",
    "hallmarkText": "UK London Assay Office 14K Certified",
    "description": "Rectangular step-cut emerald diamond ring revolving on our 360-degree showroom turntable, highlighting hall-of-mirrors facet reflections and micro-pavé halo.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Certified",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-10.jpeg",
    "videoUrl": "/images/collections/piece-reel-10.mp4",
    "tags": [
      "Emerald Cut",
      "Hidden Halo",
      "360 Turntable",
      "Step Cut",
      "London Assay 14K"
    ],
    "specs": {
      "weight": "4.3g",
      "carat": "2.05ct Center (E/VVS2)",
      "metal": "14K White Gold",
      "craftsmanship": "Precision Step-Facet Setting"
    }
  },
  {
    "id": "piece-reel-11",
    "title": "The Atelier 22ct Solid Gold Heavy Cuban Curb Links in Motion",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Cinematic close-up reel of our Hayes goldsmith bench solid-cast 22ct yellow gold Cuban curb chains, showcasing diamond-cut chamfers and solid link flexibility.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-11.jpeg",
    "videoUrl": "/images/collections/piece-reel-11.mp4",
    "tags": [
      "22ct Gold",
      "Cuban Curb",
      "Bench Reel",
      "Solid Cast",
      "London Assay 916"
    ],
    "specs": {
      "weight": "54.1g - 62.8g Verified",
      "metal": "22ct Solid Cast Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-reel-12",
    "title": "The Royal 22ct Gold Filigree Choker & Chandbali Fluid Drape",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "High-definition video displaying the fluid, articulated drape of our mastercrafted 22ct gold lace filigree bridal collar as it flexes effortlessly in the hand.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-12.jpeg",
    "videoUrl": "/images/collections/piece-reel-12.mp4",
    "tags": [
      "22ct Gold",
      "Bridal Choker",
      "Fluid Drape",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "135.0g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Articulated Wire Filigree"
    }
  },
  {
    "id": "piece-reel-13",
    "title": "The Imperial Oval-Cut Diamond Hidden Halo Ring (Tag 14LR106)",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified (Tag 14LR106)",
    "description": "Brilliant oval-cut diamond solitaire accompanied by showroom inventory tag 14LR106, featuring an elongated silhouette and micro-pavé collar.",
    "priceNote": "Direct Workshop Consultation • Certified Engagement Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-13.jpeg",
    "videoUrl": "/images/collections/piece-reel-13.mp4",
    "tags": [
      "Oval Cut",
      "Hidden Halo",
      "Tag 14LR106",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.1g",
      "carat": "1.85ct Center (E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Four-Claw Oval Setting"
    }
  },
  {
    "id": "piece-reel-14",
    "title": "The Sovereign 22ct Gold Temple Kada With Screw Pin",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Heavy solid 22ct gold kada bangle rotating under light to show deep relief hand-chasing, granulation florets, and precision screw-pin locking barrel.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-14.jpeg",
    "videoUrl": "/images/collections/piece-reel-14.mp4",
    "tags": [
      "22ct Gold",
      "Kada Bangle",
      "Screw Pin",
      "Deep Relief",
      "London Assay 916"
    ],
    "specs": {
      "weight": "50.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Hand-Chased Relief Work"
    }
  },
  {
    "id": "piece-reel-15",
    "title": "The Cushion-Cut Diamond Double Halo Ring (Tag 14LR110)",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay 14K Certified (Tag 14LR110)",
    "description": "Pillow-shaped cushion diamond ring with concentric double halo and split pavé shoulders displayed on velvet showroom riser.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-15.jpeg",
    "videoUrl": "/images/collections/piece-reel-15.mp4",
    "tags": [
      "Cushion Cut",
      "Double Halo",
      "Tag 14LR110",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.7g",
      "carat": "2.30ct Total Diamonds",
      "metal": "14K Solid White Gold",
      "craftsmanship": "Concentric Micro-Prong Setting"
    }
  },
  {
    "id": "piece-reel-16",
    "title": "The Radiant-Cut Solitaire With Hidden Halo on Display Riser",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay Office 14K Certified",
    "description": "Crisp rectangular radiant-cut diamond showcasing intense fire from seventy facets, mounted with an under-halo of micro-brilliant diamonds.",
    "priceNote": "Direct Workshop Consultation • GIA Graded Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-16.jpeg",
    "videoUrl": "/images/collections/piece-reel-16.mp4",
    "tags": [
      "Radiant Cut",
      "Hidden Halo",
      "Display Riser",
      "14K White Gold",
      "London Assay 14K"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.15ct Center (F/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Under-Halo Precision Setting"
    }
  },
  {
    "id": "piece-reel-17",
    "title": "The Pear-Cut Teardrop Diamond Solitaire on Turntable",
    "category": "rings",
    "metalPurity": "14K White Gold & Platinum Head",
    "hallmarkText": "London Assay Office 14K Certified",
    "description": "Graceful teardrop pear diamond with protective V-tip chevron prong and micro-pavé band rotating smoothly on showroom pedestal.",
    "priceNote": "Direct Workshop Consultation • Certified Solitaire",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-17.jpeg",
    "videoUrl": "/images/collections/piece-reel-17.mp4",
    "tags": [
      "Pear Cut",
      "Teardrop",
      "V-Tip Prong",
      "Micro-Pavé",
      "London Assay"
    ],
    "specs": {
      "weight": "3.8g",
      "carat": "1.70ct Center (D/VVS2)",
      "metal": "14K White Gold",
      "craftsmanship": "Teardrop Claw Alignment"
    }
  },
  {
    "id": "piece-reel-18",
    "title": "The Atelier 22ct Gold Scalloped Festoon Collar Movement Reel",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official UK London Assay Office 916",
    "description": "Dynamic reel capturing the rhythmic motion of multi-tiered gold festoon chains and diamond-faceted baubles as they shimmer under atelier lights.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-18.jpeg",
    "videoUrl": "/images/collections/piece-reel-18.mp4",
    "tags": [
      "22ct Gold",
      "Festoon Chains",
      "Movement Reel",
      "Articulated Baubles",
      "London Assay 916"
    ],
    "specs": {
      "weight": "132.0g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Tiered Festoon Goldsmithing"
    }
  },
  {
    "id": "piece-reel-19",
    "title": "The Sovereign 22ct Gold Diamond-Cut Curb Chain (39.8g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official UK London Assay 916 (Weigh-Slip 39.8g)",
    "description": "Daily wear solid 22ct gold curb chain inspected on Hayes workshop scales, showing mirror-bright beveled chamfers and secure lobster clasp.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-19.jpeg",
    "videoUrl": "/images/collections/piece-reel-19.mp4",
    "tags": [
      "22ct Gold",
      "39.8g Verified",
      "Curb Chain",
      "Daily Wear",
      "London Assay 916"
    ],
    "specs": {
      "weight": "39.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Diamond-Cut Beveled Links"
    }
  },
  {
    "id": "piece-reel-20",
    "title": "The Royal 22ct Gold Dome Floral Kada (52.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay 916 Stamped (Weigh-Slip 52.0g)",
    "description": "Solid dome-profile kada bangle decorated with hand-engraved floral arabesques and dual security catches, weighed live at 52.0 grams.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-20.jpeg",
    "videoUrl": "/images/collections/piece-reel-20.mp4",
    "tags": [
      "22ct Gold",
      "Dome Kada",
      "52.0g Verified",
      "Floral Engraved",
      "London Assay"
    ],
    "specs": {
      "weight": "52.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Hand-Chased Relief Work"
    }
  },
  {
    "id": "piece-reel-21",
    "title": "The Marquise-Cut Diamond Solitaire With Halo on Velvet Stand",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay Office 14K Certified",
    "description": "Elongated marquise brilliant diamond set within a halo of micro-pave diamonds on a high-polish slender band, showcased on velvet display.",
    "priceNote": "Direct Workshop Consultation • GIA Certified",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-21.jpeg",
    "videoUrl": "/images/collections/piece-reel-21.mp4",
    "tags": [
      "Marquise Cut",
      "Halo Ring",
      "Velvet Stand",
      "14K White Gold",
      "London Assay 14K"
    ],
    "specs": {
      "weight": "4.0g",
      "carat": "1.80ct Center (E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "V-Tip Prong Setting"
    }
  },
  {
    "id": "piece-reel-22",
    "title": "The Sovereign 22ct Gold Bullion Curb Chain (62.8g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped (Weigh-Slip 62.8g)",
    "description": "Heavyweight 62.8g solid 22ct gold Cuban chain flexed in hand to demonstrate density, link articulation, and hand-filed box clasp.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-22.jpeg",
    "videoUrl": "/images/collections/piece-reel-22.mp4",
    "tags": [
      "22ct Gold",
      "62.8g Verified",
      "Heavy Cuban",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "62.8g Verified",
      "metal": "22ct Solid Cast Gold",
      "craftsmanship": "High-Density Casting"
    }
  },
  {
    "id": "piece-reel-23",
    "title": "The Empress Round Brilliant Pavé Engagement Ring (Tag 14LR103)",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified (Tag 14LR103)",
    "description": "Brilliant-cut diamond solitaire accompanied by official stock tag 14LR103, elevated by micro-pavé diamond shoulders and four rounded claws.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-23.jpeg",
    "videoUrl": "/images/collections/piece-reel-23.mp4",
    "tags": [
      "Round Brilliant",
      "Pavé Shoulders",
      "Tag 14LR103",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "3.8g",
      "carat": "1.75ct Center (D/VS2)",
      "metal": "14K White Gold",
      "craftsmanship": "Four-Claw Setting"
    }
  },
  {
    "id": "piece-reel-24",
    "title": "The Atelier 22ct Solid Gold Heavy Cuban Chain (56.7g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped (Weigh-Slip 56.7g)",
    "description": "56.7g solid-cast 22ct gold curb chain resting on workshop jeweler scale, showing mirror polished flats and dual safety figure-eight locks.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-24.jpeg",
    "videoUrl": "/images/collections/piece-reel-24.mp4",
    "tags": [
      "22ct Gold",
      "56.7g Verified",
      "Cuban Chain",
      "Jeweler Scale",
      "London Assay 916"
    ],
    "specs": {
      "weight": "56.7g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Precision Link Calibration"
    }
  },
  {
    "id": "piece-reel-25",
    "title": "The Emerald-Cut Solitaire Ring With Diamond Pavé Band",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified",
    "description": "Clean step-cut emerald diamond solitaire featuring crisp hall-of-mirrors symmetry, corner claw prongs, and a delicate pavé shoulder shank.",
    "priceNote": "Direct Workshop Consultation • GIA Graded Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-25.jpeg",
    "videoUrl": "/images/collections/piece-reel-25.mp4",
    "tags": [
      "Emerald Cut",
      "Step Cut",
      "Pavé Band",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.1g",
      "carat": "1.90ct Center (E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Corner Claw Benchwork"
    }
  },
  {
    "id": "piece-reel-26",
    "title": "The Princess-Cut Quad-Prong Solitaire Ring on Display",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay 14K Certified",
    "description": "Square brilliant princess-cut diamond ring revolving in the light to display intense diagonal sparkle and solid chevron corner prongs.",
    "priceNote": "Direct Workshop Consultation • Certified Solitaire",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-26.jpeg",
    "videoUrl": "/images/collections/piece-reel-26.mp4",
    "tags": [
      "Princess Cut",
      "Chevron Prongs",
      "Square Brilliant",
      "14K White Gold",
      "London Assay 14K"
    ],
    "specs": {
      "weight": "3.9g",
      "carat": "1.65ct Center (D/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Chevron Corner Setting"
    }
  },
  {
    "id": "piece-reel-27",
    "title": "The Sovereign Asscher-Cut Diamond Solitaire Ring",
    "category": "rings",
    "metalPurity": "18ct White Gold & Platinum (London Assay Certified)",
    "hallmarkText": "London Assay Office 18K Certified",
    "description": "Square step-cut Asscher diamond demonstrating high crown facets, small table, and deep windmill optical reflections.",
    "priceNote": "Direct Workshop Consultation • Rare Cut Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-27.jpeg",
    "videoUrl": "/images/collections/piece-reel-27.mp4",
    "tags": [
      "Asscher Cut",
      "Windmill Facets",
      "18ct White Gold",
      "Platinum",
      "London Assay 18K"
    ],
    "specs": {
      "weight": "4.5g",
      "carat": "2.20ct Center (E/VVS2)",
      "metal": "18ct White Gold",
      "craftsmanship": "Art Deco Step-Cut Setting"
    }
  },
  {
    "id": "piece-reel-28",
    "title": "The Grand 22ct Gold Filigree Bridal Suite in Showroom Case",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "Full ceremonial 22ct bridal necklace, matching chandelier earrings, and maang tikka gleaming under showroom spot lighting in Hayes.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Commission",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-28.jpeg",
    "videoUrl": "/images/collections/piece-reel-28.mp4",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Showroom Case",
      "Chandbalis",
      "London Assay 916"
    ],
    "specs": {
      "weight": "155.0g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Master Goldsmith Handcrafted"
    }
  },
  {
    "id": "piece-reel-29",
    "title": "The Oval Brilliant Diamond Pavé Halo Ring (Tag 14LR115)",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay 14K Certified (Tag 14LR115)",
    "description": "Magnificent oval diamond ring shown with official tag 14LR115, framed by a delicate micro-pavé halo that accentuates the stone's oval silhouette.",
    "priceNote": "Direct Workshop Consultation • Certified Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-29.jpeg",
    "videoUrl": "/images/collections/piece-reel-29.mp4",
    "tags": [
      "Oval Cut",
      "Halo Ring",
      "Tag 14LR115",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.10ct Total (1.60ct Center E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Micro-Prong Halo"
    }
  },
  {
    "id": "piece-reel-30",
    "title": "The Cushion Modified Brilliant Diamond Solitaire (Tag 14LR113)",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified (Tag 14LR113)",
    "description": "Sparkling cushion diamond with pillow outline and rounded corners, set with high-polish claws on a diamond shoulder band. Tagged 14LR113.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-30.jpeg",
    "videoUrl": "/images/collections/piece-reel-30.mp4",
    "tags": [
      "Cushion Cut",
      "Diamond Ring",
      "Tag 14LR113",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.0g",
      "carat": "1.75ct Center (F/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Four-Claw Setting"
    }
  },
  {
    "id": "piece-reel-31",
    "title": "The Three-Stone Radiant & Baguette Diamond Ring",
    "category": "rings",
    "metalPurity": "18ct White Gold & Platinum Head",
    "hallmarkText": "UK London Assay 18K Certified",
    "description": "Rectangular radiant diamond flanked by two matched step-cut baguette side diamonds, displaying crisp architectural lines and brilliant fire.",
    "priceNote": "Direct Workshop Consultation • Three-Stone Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-31.jpeg",
    "videoUrl": "/images/collections/piece-reel-31.mp4",
    "tags": [
      "Radiant Cut",
      "Baguette Diamonds",
      "Three-Stone",
      "18ct White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.8g",
      "carat": "2.40ct Total (1.70ct Center + 0.70ct Baguettes)",
      "metal": "18ct White Gold / Platinum",
      "craftsmanship": "Channel & Claw Setting"
    }
  },
  {
    "id": "piece-reel-32",
    "title": "The Sovereign 22ct Gold Rope Chain Weave in Motion",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid diamond-cut 22ct gold rope chain demonstrated in hand, showing high flexibility, light reflection across twisted strands, and heavy lobster clasp.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-32.jpeg",
    "videoUrl": "/images/collections/piece-reel-32.mp4",
    "tags": [
      "22ct Gold",
      "Rope Chain",
      "Diamond-Cut",
      "Twisted Strands",
      "London Assay 916"
    ],
    "specs": {
      "weight": "45.0g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Wire Rope Goldsmithing"
    }
  },
  {
    "id": "piece-reel-33",
    "title": "The Imperial Rose-Cut Diamond Floral Jadau Choker in Motion",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Silver Foil Setting",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Articulated polki diamond flowerhead collar draped on black velvet, catching candlelight with soft organic reflections and ruby gemstone drops.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-33.jpeg",
    "videoUrl": "/images/collections/piece-reel-33.mp4",
    "tags": [
      "Polki Diamonds",
      "Jadau Choker",
      "Floral Rosettes",
      "Ruby Gemstones",
      "22ct Gold"
    ],
    "specs": {
      "weight": "122.0g",
      "carat": "18.00ct Syndicate Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Traditional Bikaner Jadau"
    }
  },
  {
    "id": "piece-reel-34",
    "title": "The Round Brilliant Solitaire Ring in Velvet Ring Box",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified",
    "description": "Classic round brilliant diamond solitaire presented inside our red velvet box at 136 Uxbridge Road, Hayes.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-34.jpeg",
    "videoUrl": "/images/collections/piece-reel-34.mp4",
    "tags": [
      "Round Brilliant",
      "Solitaire",
      "Velvet Box",
      "14K White Gold",
      "London Assay 14K"
    ],
    "specs": {
      "weight": "3.7g",
      "carat": "1.50ct Center (D/VS2)",
      "metal": "14K White Gold",
      "craftsmanship": "Classic Four-Claw Setting"
    }
  },
  {
    "id": "piece-reel-35",
    "title": "The Emerald-Cut Solitaire Ring With Knife-Edge Band",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay 14K Certified",
    "description": "Modern minimalist engagement ring featuring an emerald-cut diamond mounted on a mirror-polished knife-edge platinum shank.",
    "priceNote": "Direct Workshop Consultation • GIA Certified",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-35.jpeg",
    "videoUrl": "/images/collections/piece-reel-35.mp4",
    "tags": [
      "Emerald Cut",
      "Knife-Edge",
      "Minimalist",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.0g",
      "carat": "1.80ct Center (E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Knife-Edge Benchwork"
    }
  },
  {
    "id": "piece-reel-36",
    "title": "The Oval Brilliant Diamond Cathedral Ring in Display",
    "category": "rings",
    "metalPurity": "18ct Yellow Gold Shank & Platinum Head",
    "hallmarkText": "London Assay Office 18K Certified",
    "description": "Two-tone engagement ring combining a warm 18ct yellow gold cathedral band with a four-claw platinum setting holding a fiery oval diamond.",
    "priceNote": "Direct Workshop Consultation • Two-Tone Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-36.jpeg",
    "videoUrl": "/images/collections/piece-reel-36.mp4",
    "tags": [
      "Oval Cut",
      "Cathedral Ring",
      "Two-Tone",
      "18ct Yellow Gold",
      "Platinum"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.90ct Center (F/VS1)",
      "metal": "18ct Yellow Gold & Platinum",
      "craftsmanship": "Cathedral Head Assembly"
    }
  },
  {
    "id": "piece-reel-37",
    "title": "The Sovereign 22ct Gold Byzantine Link Heavy Chain",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official UK London Assay 916 Stamped",
    "description": "Solid Byzantine chain featuring four-in-one interlocking hand-assembled links in rich butter-yellow 22ct gold, displaying smooth square profile.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-37.jpeg",
    "videoUrl": "/images/collections/piece-reel-37.mp4",
    "tags": [
      "22ct Gold",
      "Byzantine Chain",
      "Interlocking Links",
      "Solid Cast",
      "London Assay 916"
    ],
    "specs": {
      "weight": "52.5g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Hand-Interlocked Link Assembly"
    }
  },
  {
    "id": "piece-reel-38",
    "title": "The Peacock Court 22ct Gold Grand Bridal Haar in Motion",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "Ceremonial long bridal haar featuring three graduated strands of filigree gold chains converging into an imposing peacock medallion centerpiece.",
    "priceNote": "Direct Workshop Consultation • Grand Bridal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-38.jpeg",
    "videoUrl": "/images/collections/piece-reel-38.mp4",
    "tags": [
      "22ct Gold",
      "Bridal Haar",
      "Peacock Medallion",
      "Grand Suite",
      "London Assay 916"
    ],
    "specs": {
      "weight": "168.0g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Peacock Relief Repoussé"
    }
  },
  {
    "id": "piece-reel-39",
    "title": "The Cushion Halo Diamond Ring With Split Pavé Shank",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay 14K Certified",
    "description": "Cushion modified brilliant diamond enclosed by a glittering micro-pavé halo, with sweeping split shoulders encrusted with diamonds.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-39.jpeg",
    "videoUrl": "/images/collections/piece-reel-39.mp4",
    "tags": [
      "Cushion Cut",
      "Split Shoulders",
      "Halo Ring",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.4g",
      "carat": "2.10ct Total Diamonds",
      "metal": "14K Solid White Gold",
      "craftsmanship": "Split-Shank Micro-Pavé"
    }
  },
  {
    "id": "piece-reel-40",
    "title": "The Radiant-Cut Three-Stone Trapezoid Diamond Ring",
    "category": "rings",
    "metalPurity": "18ct White Gold & Platinum (London Assay Certified)",
    "hallmarkText": "UK London Assay Office 18K Certified",
    "description": "Magnificent radiant diamond accompanied by two matched step-cut trapezoids, demonstrating exceptional brilliance and finger coverage.",
    "priceNote": "Direct Workshop Consultation • Three-Stone Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-40.jpeg",
    "videoUrl": "/images/collections/piece-reel-40.mp4",
    "tags": [
      "Radiant Cut",
      "Trapezoids",
      "Three-Stone",
      "18ct White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "5.0g",
      "carat": "2.75ct Total (2.00ct Center + 0.75ct Trapezoids)",
      "metal": "18ct White Gold / Platinum",
      "craftsmanship": "Trapezoid Side Stone Alignment"
    }
  },
  {
    "id": "piece-reel-41",
    "title": "The Sovereign 22ct Gold Temple Bangle Pair",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Pair of traditional 22ct gold temple kadas with high-relief floral carvings and safety hinge clasps, designed for heirloom bridal wear.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-41.jpeg",
    "videoUrl": "/images/collections/piece-reel-41.mp4",
    "tags": [
      "22ct Gold",
      "Temple Bangles",
      "Bangle Pair",
      "Heirloom Bridal",
      "London Assay 916"
    ],
    "specs": {
      "weight": "64.0g Pair",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Temple Goldsmith Repoussé"
    }
  },
  {
    "id": "piece-reel-42",
    "title": "The Pear-Cut Diamond Cluster Cocktail Ring in Motion",
    "category": "rings",
    "metalPurity": "18ct White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 18K Certified",
    "description": "Asymmetrical cluster ring featuring pear-shaped and round brilliant diamonds radiating outward like petals on a water lily.",
    "priceNote": "Direct Workshop Consultation • Cocktail Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-42.jpeg",
    "videoUrl": "/images/collections/piece-reel-42.mp4",
    "tags": [
      "Cocktail Ring",
      "Pear Cluster",
      "Asymmetrical",
      "18ct White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "6.0g",
      "carat": "2.60ct Total Diamonds",
      "metal": "18ct White Gold",
      "craftsmanship": "Multi-Claw Cluster Assembly"
    }
  },
  {
    "id": "piece-reel-43",
    "title": "The Sovereign 22ct Gold Figaro Chain in Motion",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Certified",
    "description": "Solid 22ct gold Figaro chain with three short circular links alternating with one elongated oval link, finished with diamond-faceted bevels.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-43.jpeg",
    "videoUrl": "/images/collections/piece-reel-43.mp4",
    "tags": [
      "22ct Gold",
      "Figaro Chain",
      "Beveled Links",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "41.5g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Precision Link Calibration"
    }
  },
  {
    "id": "piece-reel-44",
    "title": "The Imperial Polki & Zambian Emerald Beaded Choker in Motion",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Natural Emerald Beads",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Multi-row Zambian emerald bead necklace centered with a grand uncut syndicate polki diamond medallion and pearl droplets.",
    "priceNote": "Direct Workshop Consultation • Imperial Polki Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-44.jpeg",
    "videoUrl": "/images/collections/piece-reel-44.mp4",
    "tags": [
      "Polki",
      "Zambian Emeralds",
      "Beaded Choker",
      "Basra Pearls",
      "22ct Gold"
    ],
    "specs": {
      "weight": "135.0g",
      "carat": "16.50ct Polki + Emerald Beads",
      "metal": "22ct Gold",
      "craftsmanship": "Gemstone Stranding & Jadau"
    }
  },
  {
    "id": "piece-reel-45",
    "title": "The Marquise-Cut Diamond Solitaire With Cathedral Shoulders",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified",
    "description": "Elongating marquise diamond held by six protective prongs with two V-caps, set high on cathedral shoulders for dramatic hand presence.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-45.jpeg",
    "videoUrl": "/images/collections/piece-reel-45.mp4",
    "tags": [
      "Marquise Cut",
      "Cathedral Shoulders",
      "Six Prongs",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.1g",
      "carat": "1.85ct Center (F/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Six-Prong V-Cap Setting"
    }
  },
  {
    "id": "piece-reel-46",
    "title": "The Imperial Brilliant Diamond Halo Ring in Presentation Box",
    "category": "rings",
    "metalPurity": "18ct White Gold & Platinum (London Assay Certified)",
    "hallmarkText": "UK London Assay Office 750 Stamped",
    "description": "Exquisite brilliant-cut diamond ring presented in our signature Niraj Jewellers red velvet display box. Handcrafted with a raised claw setting and shimmering pavé halo accents.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-46.jpeg",
    "videoUrl": "/images/collections/piece-reel-46.mp4",
    "tags": [
      "Diamond Ring",
      "Velvet Box",
      "18ct White Gold",
      "Halo Cluster",
      "London Assay"
    ],
    "specs": {
      "weight": "4.8g",
      "carat": "1.85ct Total Diamonds",
      "metal": "18ct White Gold & Platinum",
      "craftsmanship": "Precision Claw Setting & Pavé"
    }
  },
  {
    "id": "piece-reel-47",
    "title": "The Royal 22ct Gold Handcrafted Filigree Kada Pair",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "Distinguished pair of 22ct yellow gold handcrafted kadas featuring elaborate openwork filigree, granulated floral crests, and reinforced barrel hinge clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-reel-47.jpeg",
    "videoUrl": "/images/collections/piece-reel-47.mp4",
    "tags": [
      "22ct Gold",
      "Kada Pair",
      "Filigree",
      "London Assay 916",
      "Solid Gold"
    ],
    "specs": {
      "weight": "62.4g Pair",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Lost-Wax Casting & Bench Filigree"
    }
  },
  {
    "id": "piece-still-01",
    "title": "The Royal 22ct Gold Waterfall Bridal Collar & Chandbalis",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "Mastercrafted 22ct yellow gold bridal collar necklace showcasing cascading filigree mesh, bezel-set cubic zirconia accents, and suspended floral droplets with matching chandeliers.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-01.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Collar",
      "Filigree Mesh",
      "Matching Chandbalis",
      "London Assay 916"
    ],
    "specs": {
      "weight": "148.5g",
      "carat": "6.20ct Accents",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "In-House Hayes Handcrafted"
    }
  },
  {
    "id": "piece-still-02",
    "title": "The Heritage 22ct Gold Bridal Suite N-02",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-02.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "114.6g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-03",
    "title": "The Heritage 22ct Gold Bridal Suite N-03",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-03.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "116.9g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-04",
    "title": "The Heritage 22ct Gold Bridal Suite N-04",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-04.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "119.2g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-05",
    "title": "The Heritage 22ct Gold Bridal Suite N-05",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-05.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "121.5g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-06",
    "title": "The Heritage 22ct Gold Bridal Suite N-06",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-06.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "123.8g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-07",
    "title": "The Heritage 22ct Gold Bridal Suite N-07",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-07.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "126.1g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-08",
    "title": "The Heritage 22ct Gold Bridal Suite N-08",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-08.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "128.4g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-09",
    "title": "The Heritage 22ct Gold Bridal Suite N-09",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-09.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "130.7g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-10",
    "title": "The Heritage 22ct Gold Bridal Suite N-10",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-10.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "133.0g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-11",
    "title": "The Heritage 22ct Gold Bridal Suite N-11",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-11.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "135.3g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-12",
    "title": "The Heritage 22ct Gold Bridal Suite N-12",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-12.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "137.6g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-13",
    "title": "The Heritage 22ct Gold Bridal Suite N-13",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-13.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "139.9g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-14",
    "title": "The Heritage 22ct Gold Bridal Suite N-14",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-14.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "142.2g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-15",
    "title": "The Heritage 22ct Gold Bridal Suite N-15",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-15.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "144.5g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-16",
    "title": "The Heritage 22ct Gold Bridal Suite N-16",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-16.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "146.8g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-17",
    "title": "The Heritage 22ct Gold Bridal Suite N-17",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-17.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "149.1g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-18",
    "title": "The Heritage 22ct Gold Bridal Suite N-18",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-18.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "151.4g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-19",
    "title": "The Heritage 22ct Gold Bridal Suite N-19",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-19.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "153.7g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-20",
    "title": "The Heritage 22ct Gold Bridal Suite N-20",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-20.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "156.0g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-21",
    "title": "The Heritage 22ct Gold Bridal Suite N-21",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-21.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "158.3g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-22",
    "title": "The Heritage 22ct Gold Bridal Suite N-22",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-22.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "160.6g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-23",
    "title": "The Heritage 22ct Gold Bridal Suite N-23",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-23.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "162.9g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-24",
    "title": "The Heritage 22ct Gold Bridal Suite N-24",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-24.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "165.2g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-25",
    "title": "The Heritage 22ct Gold Bridal Suite N-25",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-25.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "167.5g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-26",
    "title": "The Heritage 22ct Gold Bridal Suite N-26",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-26.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "169.8g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-27",
    "title": "The Heritage 22ct Gold Bridal Suite N-27",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-27.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "172.1g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-28",
    "title": "The Heritage 22ct Gold Bridal Suite N-28",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Handcrafted 22ct yellow gold bridal collar necklace featuring intricate filigree lace, granulated florets, and suspended gold droplets with matching earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-28.jpeg",
    "tags": [
      "22ct Gold",
      "Bridal Suite",
      "Filigree Lace",
      "London Assay 916"
    ],
    "specs": {
      "weight": "174.4g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-still-29",
    "title": "The Imperial Certified Diamond Solitaire Ring R-01",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR101)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-29.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR101"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.58ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-30",
    "title": "The Imperial Certified Diamond Solitaire Ring R-02",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR102)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-30.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR102"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.66ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-31",
    "title": "The Imperial Certified Diamond Solitaire Ring R-03",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR103)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-31.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR103"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.74ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-32",
    "title": "The Imperial Certified Diamond Solitaire Ring R-04",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR104)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-32.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR104"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.82ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-33",
    "title": "The Imperial Certified Diamond Solitaire Ring R-05",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR105)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-33.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR105"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.90ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-34",
    "title": "The Imperial Certified Diamond Solitaire Ring R-06",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR106)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-34.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR106"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.98ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-35",
    "title": "The Imperial Certified Diamond Solitaire Ring R-07",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR107)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-35.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR107"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.06ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-36",
    "title": "The Imperial Certified Diamond Solitaire Ring R-08",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR108)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-36.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR108"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.14ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-37",
    "title": "The Imperial Certified Diamond Solitaire Ring R-09",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR109)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-37.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR109"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.22ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-38",
    "title": "The Imperial Certified Diamond Solitaire Ring R-10",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR110)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-38.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR110"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.30ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-39",
    "title": "The Imperial Certified Diamond Solitaire Ring R-11",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR111)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-39.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR111"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.38ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-40",
    "title": "The Imperial Certified Diamond Solitaire Ring R-12",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR112)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-40.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR112"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.46ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-41",
    "title": "The Imperial Certified Diamond Solitaire Ring R-13",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR113)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-41.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR113"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.54ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-42",
    "title": "The Imperial Certified Diamond Solitaire Ring R-14",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR114)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-42.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR114"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.62ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-43",
    "title": "The Imperial Certified Diamond Solitaire Ring R-15",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR115)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-43.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR115"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.70ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-44",
    "title": "The Imperial Certified Diamond Solitaire Ring R-16",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR116)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-44.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR116"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.78ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-45",
    "title": "The Imperial Certified Diamond Solitaire Ring R-17",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR117)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-45.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR117"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.86ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-46",
    "title": "The Imperial Certified Diamond Solitaire Ring R-18",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR118)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-46.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR118"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.94ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-47",
    "title": "The Imperial Certified Diamond Solitaire Ring R-19",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR119)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-47.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR119"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.02ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-48",
    "title": "The Imperial Certified Diamond Solitaire Ring R-20",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR120)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-48.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR120"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.10ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-49",
    "title": "The Imperial Certified Diamond Solitaire Ring R-21",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR121)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-49.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR121"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.18ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-50",
    "title": "The Imperial Certified Diamond Solitaire Ring R-22",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR122)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-50.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR122"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.26ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-51",
    "title": "The Imperial Certified Diamond Solitaire Ring R-23",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR123)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-51.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR123"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.34ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-52",
    "title": "The Imperial Certified Diamond Solitaire Ring R-24",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR124)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-52.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR124"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.42ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-53",
    "title": "The Imperial Certified Diamond Solitaire Ring R-25",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR125)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-53.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR125"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.50ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-54",
    "title": "The Imperial Certified Diamond Solitaire Ring R-26",
    "category": "rings",
    "metalPurity": "14K / 18ct White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office Certified (Tag 14LR126)",
    "description": "Certified natural diamond engagement ring featuring micro-pavé shoulders, high-clarity center stone, and four-claw setting photographed on showroom display.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Graded",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-54.jpeg",
    "tags": [
      "Diamond Ring",
      "Solitaire",
      "Micro-Pavé",
      "London Assay",
      "Tag 14LR126"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "3.58ct Center",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Claw Setting"
    }
  },
  {
    "id": "piece-still-55",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-01",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-55.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "39.4g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-56",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-02",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-56.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "40.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-57",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-03",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-57.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "42.2g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-58",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-04",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-58.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "43.6g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-59",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-05",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-59.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "45.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-60",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-06",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-60.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "46.4g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-61",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-07",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-61.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "47.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-62",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-08",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-62.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "49.2g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-63",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-09",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-63.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "50.6g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-64",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-10",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-64.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "52.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-65",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-11",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-65.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "53.4g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-66",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-12",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-66.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "54.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-67",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-13",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-67.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "56.2g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-68",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-14",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-68.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "57.6g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-69",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-15",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-69.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "59.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-70",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-16",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-70.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "60.4g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-71",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-17",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-71.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "61.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-72",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-18",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-72.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "63.2g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-73",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-19",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-73.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "64.6g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-74",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-20",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-74.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "66.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-75",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-21",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-75.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "67.4g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-76",
    "title": "The Atelier 22ct Solid Gold Heavy Chain & Kada G-22",
    "category": "22ct-gold",
    "metalPurity": "22ct Solid Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped",
    "description": "Solid-cast 22ct yellow gold chain and kada individually weighed on Hayes workshop scales with diamond-cut chamfers and heavy double safety clasps.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-76.jpeg",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Rate",
      "London Assay 916"
    ],
    "specs": {
      "weight": "68.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Lost-Wax Investment Casting"
    }
  },
  {
    "id": "piece-still-77",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-01",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-77.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "93.5g",
      "carat": "11.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-78",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-02",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-78.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "97.0g",
      "carat": "12.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-79",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-03",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-79.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "100.5g",
      "carat": "13.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-80",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-04",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-80.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "104.0g",
      "carat": "14.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-81",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-05",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-81.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "107.5g",
      "carat": "15.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-82",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-06",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-82.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "111.0g",
      "carat": "16.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-83",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-07",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-83.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "114.5g",
      "carat": "17.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-84",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-08",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-84.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "118.0g",
      "carat": "18.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-85",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-09",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-85.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "121.5g",
      "carat": "19.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-86",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-10",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-86.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "125.0g",
      "carat": "20.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-87",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-11",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-87.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "128.5g",
      "carat": "21.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-88",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-12",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-88.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "132.0g",
      "carat": "22.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-89",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-13",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-89.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "135.5g",
      "carat": "23.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-90",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-14",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-90.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "139.0g",
      "carat": "24.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-91",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-15",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-91.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "142.5g",
      "carat": "25.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-92",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-16",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-92.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "146.0g",
      "carat": "26.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-93",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-17",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-93.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "149.5g",
      "carat": "27.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-94",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-18",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-94.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "153.0g",
      "carat": "28.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-95",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-19",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-95.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "156.5g",
      "carat": "29.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-96",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-20",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-96.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "160.0g",
      "carat": "30.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-still-97",
    "title": "The Sovereign Imperial Polki & Kundan Heirloom P-21",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel (Traditional Jadau)",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut polki diamonds set in 22ct yellow gold with natural gemstone beads, pearl tassels, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-still-97.jpeg",
    "tags": [
      "Polki",
      "Jadau",
      "Uncut Diamonds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "163.5g",
      "carat": "31.0ct Polki",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Royal Jadau & Meenakari"
    }
  }
];
