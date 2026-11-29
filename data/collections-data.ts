// Niraj Jewellers Ltd: Official 98-Piece Certified Atelier Collection Vault
// 100% Truthful Asset Matching: Every piece has its own unique, verified showroom asset.
// ZERO duplicates: 98 unique high-res photographs and 58 authentic 1080p video reels.
// Admin Dashboard, Dossier Modals, and Atelier Grid fully synchronized.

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
    "id": "piece-01",
    "title": "The Royal 22ct Gold Waterfall Bridal Collar & Chandbalis",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "Mastercrafted 22ct yellow gold bridal collar necklace showcasing cascading filigree mesh, bezel-set cubic zirconia accents, and suspended floral droplets with matching chandeliers.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-01.jpeg",
    "videoUrl": "/images/collections/piece-01.mp4",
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
    "id": "piece-02",
    "title": "The Heritage Scalloped Festoon 22ct Gold Bridal Suite",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Multi-tiered scalloped collar necklace with articulated festoon chains, granulated florets, and suspended gold baubles with matching imperial drop earrings.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-02.jpeg",
    "videoUrl": "/images/collections/piece-02.mp4",
    "tags": [
      "22ct Gold",
      "Scalloped Festoon",
      "Bridal Collar",
      "Granulation",
      "London Assay"
    ],
    "specs": {
      "weight": "132.0g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Hayes Master Goldsmith Filigree"
    }
  },
  {
    "id": "piece-03",
    "title": "The Empress Multi-Tier Floral Choker & Long Haar Set",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Hallmarked",
    "description": "Grand royal wedding necklace ensemble featuring a choker collar layered over an elongated floral festoon haar with dual peacock medallions and matching jhumkis.",
    "priceNote": "Direct Workshop Consultation • Bridal Vault Commission",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-03.jpeg",
    "videoUrl": "/images/collections/piece-03.mp4",
    "tags": [
      "22ct Gold",
      "Bridal Haar",
      "Peacock Medallion",
      "Grand Choker",
      "London Assay 916"
    ],
    "specs": {
      "weight": "168.4g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Dual-Layer Goldsmithing"
    }
  },
  {
    "id": "piece-04",
    "title": "The Regent Granulated Filigree Choker & Ear Pendants",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916",
    "description": "Exquisite high-neck collar crafted with micro-granulation spheres, hand-twisted gold rope bordering, and suspended bell droplet pendants.",
    "priceNote": "Direct Workshop Consultation • Royal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-04.jpeg",
    "videoUrl": "/images/collections/piece-04.mp4",
    "tags": [
      "22ct Gold",
      "High Choker",
      "Micro-Granulation",
      "Rope Border",
      "London Assay"
    ],
    "specs": {
      "weight": "112.6g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Micro-Granulation Benchwork"
    }
  },
  {
    "id": "piece-05",
    "title": "The Sovereign Lattice Lace Bridal Collar Suite",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Openwork lattice lace gold necklace featuring intertwined floral arabesques, polished high-carat gold leaves, and articulated suspended tassel fringes.",
    "priceNote": "Direct Workshop Consultation • Masterpiece Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-05.jpeg",
    "videoUrl": "/images/collections/piece-05.mp4",
    "tags": [
      "22ct Gold",
      "Lattice Lace",
      "Floral Arabesque",
      "Tassel Fringe",
      "London Assay"
    ],
    "specs": {
      "weight": "124.8g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Openwork Bench Filigree"
    }
  },
  {
    "id": "piece-06",
    "title": "The Peacock Court Grand Ceremonial Bridal Necklace",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Intricately embossed royal peacock crest center medallion suspended from a triple-row beaded choker chain with matching chandelier jhumkis.",
    "priceNote": "Direct Workshop Consultation • Ceremonial Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-06.jpeg",
    "videoUrl": "/images/collections/piece-06.mp4",
    "tags": [
      "22ct Gold",
      "Peacock Crest",
      "Chandelier Jhumkis",
      "Ceremonial Suite",
      "London Assay"
    ],
    "specs": {
      "weight": "142.2g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Relief Embossing & Repoussé"
    }
  },
  {
    "id": "piece-07",
    "title": "The Imperial Rose-Cut Bloom Choker Ensemble",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Floral motif bridal collar with bezel-set brilliant accent stones, diamond-cut gold petal fringes, and hand-strung gold tassel drops.",
    "priceNote": "Direct Workshop Consultation • Heirloom Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-07.jpeg",
    "videoUrl": "/images/collections/piece-07.mp4",
    "tags": [
      "22ct Gold",
      "Rose Bloom",
      "Diamond-Cut Petals",
      "Hand-Strung",
      "London Assay 916"
    ],
    "specs": {
      "weight": "135.5g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hand-Cut Goldsmithing"
    }
  },
  {
    "id": "piece-08",
    "title": "The Celestial Starburst 22ct Gold Bridal Suite",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped",
    "description": "Radiating geometric starburst collar necklace accompanied by three-tier dangling drop earrings with safety clasps and matching maang tikka.",
    "priceNote": "Direct Workshop Consultation • Bespoke Bridal Commission",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-08.jpeg",
    "videoUrl": "/images/collections/piece-08.mp4",
    "tags": [
      "22ct Gold",
      "Starburst Motif",
      "Maang Tikka",
      "Drop Earrings",
      "London Assay"
    ],
    "specs": {
      "weight": "155.0g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Precision Geometric Setting"
    }
  },
  {
    "id": "piece-09",
    "title": "The Maharani Triple-Layered Filigree Haar",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Hallmarked",
    "description": "Elongated regal bridal haar featuring three graduated filigree chains converging into an ornate centerpiece set with ruby-colored gemstone drops.",
    "priceNote": "Direct Workshop Consultation • Long Bridal Haar",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-09.jpeg",
    "videoUrl": "/images/collections/piece-09.mp4",
    "tags": [
      "22ct Gold",
      "Long Haar",
      "Triple Layered",
      "Ruby Gemstones",
      "London Assay 916"
    ],
    "specs": {
      "weight": "178.2g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Multi-Chain Goldsmith Assembly"
    }
  },
  {
    "id": "piece-10",
    "title": "The Royal Lotus Petal Sculpted Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Certified",
    "description": "Continuous scalloped lotus petals individually sculpted and soldered with delicate gold beads, paired with matching statement chandbalis.",
    "priceNote": "Direct Workshop Consultation • Lotus Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-10.jpeg",
    "videoUrl": "/images/collections/piece-10.mp4",
    "tags": [
      "22ct Gold",
      "Lotus Petals",
      "Chandbalis",
      "Hand-Soldered",
      "London Assay"
    ],
    "specs": {
      "weight": "128.4g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Sculpted Petal Benchwork"
    }
  },
  {
    "id": "piece-11",
    "title": "The Victoria Crown Arch 22ct Bridal Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Stamped",
    "description": "Regal crown arch collar necklace designed for high-neck bridal styling, featuring micro-floret filigree and suspended teardrop gold beads.",
    "priceNote": "Direct Workshop Consultation • Royal Crown Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-11.jpeg",
    "videoUrl": "/images/collections/piece-11.mp4",
    "tags": [
      "22ct Gold",
      "Crown Arch",
      "High Neck",
      "Teardrop Beads",
      "London Assay 916"
    ],
    "specs": {
      "weight": "119.5g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Hayes Master Goldsmith Crownwork"
    }
  },
  {
    "id": "piece-12",
    "title": "The Grandeur Paisley Medallion Wedding Suite",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Traditional paisley (kalka) motif collar set with luminous central gemstones, framed by diamond-cut yellow gold granules and matching jhumkas.",
    "priceNote": "Direct Workshop Consultation • Paisley Wedding Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-12.jpeg",
    "videoUrl": "/images/collections/piece-12.mp4",
    "tags": [
      "22ct Gold",
      "Paisley Motif",
      "Kalka Suite",
      "Jhumkas",
      "London Assay"
    ],
    "specs": {
      "weight": "144.0g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Traditional Kalka Repoussé"
    }
  },
  {
    "id": "piece-13",
    "title": "The Diamond-Cut Festoon Cascading Bridal Suite",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Cascading multi-strand festoon necklace with light-refracting diamond-cut beads and articulated gold tassels that drape gracefully along the collarbone.",
    "priceNote": "Direct Workshop Consultation • Cascading Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-13.jpeg",
    "videoUrl": "/images/collections/piece-13.mp4",
    "tags": [
      "22ct Gold",
      "Diamond-Cut",
      "Multi-Strand",
      "Articulated Tassels",
      "London Assay"
    ],
    "specs": {
      "weight": "136.2g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Diamond-Faceting Precision"
    }
  },
  {
    "id": "piece-14",
    "title": "The Sovereign Filigree Crescent Moon Bridal Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Romantic crescent moon silhouette collar with hand-twisted wire rope filigree, gemstone-studded flowerheads, and matching crescent earrings.",
    "priceNote": "Direct Workshop Consultation • Crescent Moon Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-14.jpeg",
    "videoUrl": "/images/collections/piece-14.mp4",
    "tags": [
      "22ct Gold",
      "Crescent Moon",
      "Wire Rope",
      "Bridal Choker",
      "London Assay 916"
    ],
    "specs": {
      "weight": "122.8g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Twisted Wire Rope Filigree"
    }
  },
  {
    "id": "piece-15",
    "title": "The Mughal Royal Floral Mesh Bridal Set",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped",
    "description": "Supple, fluid 22ct gold mesh collar adorned with raised floral rosettes and micro-bead fringe drops for unparalleled comfort and bridal splendor.",
    "priceNote": "Direct Workshop Consultation • Mughal Mesh Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-15.jpeg",
    "videoUrl": "/images/collections/piece-15.mp4",
    "tags": [
      "22ct Gold",
      "Fluid Mesh",
      "Floral Rosettes",
      "Micro-Beads",
      "London Assay"
    ],
    "specs": {
      "weight": "141.5g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Articulated Gold Mesh Weaving"
    }
  },
  {
    "id": "piece-16",
    "title": "The Regal Sunburst Filigree Wedding Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Bold architectural collar with repeating sunburst fan motifs, accented with round brilliant gemstones and suspended gold droplet spheres.",
    "priceNote": "Direct Workshop Consultation • Sunburst Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-16.jpeg",
    "videoUrl": "/images/collections/piece-16.mp4",
    "tags": [
      "22ct Gold",
      "Sunburst Motif",
      "Fan Design",
      "Droplet Spheres",
      "London Assay 916"
    ],
    "specs": {
      "weight": "130.0g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Radial Bench Filigree"
    }
  },
  {
    "id": "piece-17",
    "title": "The Princess Garden Granulated Bridal Collar",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Botanical blossom-inspired gold collar with alternating matte and high-polish leaf motifs, paired with matching articulated bell earrings.",
    "priceNote": "Direct Workshop Consultation • Botanical Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-17.jpeg",
    "videoUrl": "/images/collections/piece-17.mp4",
    "tags": [
      "22ct Gold",
      "Botanical Blossom",
      "Matte & Polish",
      "Bell Earrings",
      "London Assay"
    ],
    "specs": {
      "weight": "126.7g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Dual-Texture Goldsmithing"
    }
  },
  {
    "id": "piece-18",
    "title": "The Grand Royal Durbar Bridal Haar & Earrings",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Certified",
    "description": "Ceremonial royal court haar necklace featuring five graduated strands of solid gold beads linked to an imposing carved gold pendant.",
    "priceNote": "Direct Workshop Consultation • Durbar Ceremonial Haar",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-18.jpeg",
    "videoUrl": "/images/collections/piece-18.mp4",
    "tags": [
      "22ct Gold",
      "Durbar Haar",
      "Five Strands",
      "Carved Pendant",
      "London Assay 916"
    ],
    "specs": {
      "weight": "182.0g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Royal Durbar Goldsmith Assembly"
    }
  },
  {
    "id": "piece-19",
    "title": "The Golden Web Scalloped Bridal Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Delicate yet resilient openwork web collar with diamond-faceted gold beads and suspended fringe drops that catch candlelight effortlessly.",
    "priceNote": "Direct Workshop Consultation • Golden Web Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-19.jpeg",
    "videoUrl": "/images/collections/piece-19.mp4",
    "tags": [
      "22ct Gold",
      "Openwork Web",
      "Diamond Facets",
      "Fringe Drops",
      "London Assay"
    ],
    "specs": {
      "weight": "118.4g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Intricate Web Wirework"
    }
  },
  {
    "id": "piece-20",
    "title": "The Imperial Rani Haar Heritage Bridal Ensemble",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Stamped",
    "description": "Traditional Rani Haar with hand-woven gold chain links and an ornate Mughal-inspired medallion centerpiece, paired with matching jhumkas.",
    "priceNote": "Direct Workshop Consultation • Rani Haar Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-20.jpeg",
    "videoUrl": "/images/collections/piece-20.mp4",
    "tags": [
      "22ct Gold",
      "Rani Haar",
      "Hand-Woven",
      "Mughal Medallion",
      "London Assay 916"
    ],
    "specs": {
      "weight": "164.2g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Traditional Hand-Woven Chainwork"
    }
  },
  {
    "id": "piece-21",
    "title": "The Queen Consort Filigree Collar & Tikkas",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Certified",
    "description": "High-carat collar necklace with symmetrical open filigree cartouches, suspended floral baubles, and matching hair ornaments.",
    "priceNote": "Direct Workshop Consultation • Consort Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-21.jpeg",
    "videoUrl": "/images/collections/piece-21.mp4",
    "tags": [
      "22ct Gold",
      "Cartouche Filigree",
      "Hair Ornaments",
      "Floral Baubles",
      "London Assay"
    ],
    "specs": {
      "weight": "138.9g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Symmetrical Cartouche Benchwork"
    }
  },
  {
    "id": "piece-22",
    "title": "The Royal Garland Cascading Blossom Bridal Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped",
    "description": "Cascading garland of hand-chased flower petals set with diamond accents, tapering gracefully into triple-strand gold chainwork.",
    "priceNote": "Direct Workshop Consultation • Garland Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-22.jpeg",
    "videoUrl": "/images/collections/piece-22.mp4",
    "tags": [
      "22ct Gold",
      "Hand-Chased",
      "Garland Suite",
      "Diamond Accents",
      "London Assay 916"
    ],
    "specs": {
      "weight": "133.4g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Hand-Chased Goldsmithing"
    }
  },
  {
    "id": "piece-23",
    "title": "The Diamond-Cut Chevron Bridal Collar Suite",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Modern chevron silhouette collar crafted in 22ct yellow gold, featuring alternating polished and diamond-cut chevron chevrons with matching drop earrings.",
    "priceNote": "Direct Workshop Consultation • Chevron Bridal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-23.jpeg",
    "videoUrl": "/images/collections/piece-23.mp4",
    "tags": [
      "22ct Gold",
      "Chevron Collar",
      "Diamond-Cut",
      "Modern Bridal",
      "London Assay"
    ],
    "specs": {
      "weight": "115.0g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Precision Chevron Setting"
    }
  },
  {
    "id": "piece-24",
    "title": "The Golden Blossom Multi-Droplet Wedding Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Intricately detailed bridal necklace with thirty-two suspended floret droplets, framed by micro-granulated gold borders and double safety clasps.",
    "priceNote": "Direct Workshop Consultation • Blossom Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-24.jpeg",
    "videoUrl": "/images/collections/piece-24.mp4",
    "tags": [
      "22ct Gold",
      "Floret Droplets",
      "Micro-Granulated",
      "Safety Clasp",
      "London Assay 916"
    ],
    "specs": {
      "weight": "127.3g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Multi-Droplet Articulated Assembly"
    }
  },
  {
    "id": "piece-25",
    "title": "The Imperial Arch Floral Filigree Bridal Set",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Sweeping architectural arches formed from gold filigree wire, crowned with micro-bead rosettes and accompanied by matching drop earrings.",
    "priceNote": "Direct Workshop Consultation • Arch Bridal Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-25.jpeg",
    "videoUrl": "/images/collections/piece-25.mp4",
    "tags": [
      "22ct Gold",
      "Architectural Arch",
      "Filigree Wire",
      "Rosettes",
      "London Assay"
    ],
    "specs": {
      "weight": "139.1g",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Architectural Wirework"
    }
  },
  {
    "id": "piece-26",
    "title": "The Majestic Peacock Crest Grand Wedding Haar",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped",
    "description": "Long bridal haar showcasing dual sculpted peacocks holding an imperial emerald-hued doublet, framed by five strands of textured gold beads.",
    "priceNote": "Direct Workshop Consultation • Peacock Wedding Haar",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-26.jpeg",
    "videoUrl": "/images/collections/piece-26.mp4",
    "tags": [
      "22ct Gold",
      "Peacock Crest",
      "Grand Haar",
      "Emerald Doublet",
      "London Assay 916"
    ],
    "specs": {
      "weight": "172.5g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Mughal Sculpted Peacock Repoussé"
    }
  },
  {
    "id": "piece-27",
    "title": "The Royal Lattice Diamond-Accent Bridal Choker",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Geometric lattice choker with bezel-set brilliant accents nestled inside each diamond-shaped cell, finished with delicate suspended bell pendants.",
    "priceNote": "Direct Workshop Consultation • Lattice Bridal Choker",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-27.jpeg",
    "videoUrl": "/images/collections/piece-27.mp4",
    "tags": [
      "22ct Gold",
      "Geometric Lattice",
      "Bezel Set",
      "Bell Pendants",
      "London Assay"
    ],
    "specs": {
      "weight": "131.8g",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Geometric Cell Benchwork"
    }
  },
  {
    "id": "piece-28",
    "title": "The Sovereign Empress Grand Bridal Suite Complete",
    "category": "bridal",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "The pinnacle of Hayes workshop bridal craft: a grand collar necklace, matching statement jhumkis, and articulated maang tikka with over 150 grams of 22ct gold.",
    "priceNote": "Direct Workshop Consultation • Masterpiece Suite",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-28.jpeg",
    "videoUrl": "/images/collections/piece-28.mp4",
    "tags": [
      "22ct Gold",
      "Empress Suite",
      "Grand Collar",
      "Jhumkis",
      "Maang Tikka",
      "London Assay 916"
    ],
    "specs": {
      "weight": "158.0g",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Master Goldsmith Pinnacle Suite"
    }
  },
  {
    "id": "piece-29",
    "title": "The Imperial Emerald-Cut Diamond Solitaire & Micro-Pavé Halo",
    "category": "rings",
    "metalPurity": "14K Gold / Platinum (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified (Tag 14LR108)",
    "description": "Certified emerald-cut diamond engagement ring featuring a hidden micro-pavé halo, four-claw corner prongs, and a knife-edge diamond pavé shoulder band. Tagged 14K J-TOS-176 / 14LR108.",
    "priceNote": "Direct Workshop Consultation • GIA / IGI Certified",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-29.jpeg",
    "videoUrl": "/images/collections/piece-29.mp4",
    "tags": [
      "Emerald Cut",
      "Diamond Solitaire",
      "Hidden Halo",
      "Micro-Pavé Band",
      "14K Gold"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "2.10ct Center (E/VS1)",
      "metal": "14K White Gold / Platinum",
      "craftsmanship": "Precision Pavé Setting"
    }
  },
  {
    "id": "piece-30",
    "title": "The Sovereign Cushion-Cut Diamond Double Halo Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay Certified (Tag 14LR111)",
    "description": "Magnificent cushion modified brilliant center stone ensconced in a concentric double halo of micro-brilliants with split pavé shank. Official showroom tag 14K J-TOS-176 / 14LR111.",
    "priceNote": "Direct Workshop Consultation • GIA Graded Center",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-30.jpeg",
    "videoUrl": "/images/collections/piece-30.mp4",
    "tags": [
      "Cushion Cut",
      "Double Halo",
      "Split Shank",
      "Diamond Pavé",
      "14K White Gold"
    ],
    "specs": {
      "weight": "4.8g",
      "carat": "2.50ct Total (1.70ct Center F/VVS2)",
      "metal": "14K Solid White Gold",
      "craftsmanship": "Concentric Micro-Prong Benchwork"
    }
  },
  {
    "id": "piece-31",
    "title": "The Royal Four-Prong Brilliant Oval Diamond Solitaire",
    "category": "rings",
    "metalPurity": "18K Gold / Platinum (London Assay Certified)",
    "hallmarkText": "Official London Assay Office 18K / Platinum Stamped",
    "description": "Timeless oval-cut solitaire held securely in four platinum claw prongs with a refined cathedral setting and hidden bridge diamonds beneath the gallery.",
    "priceNote": "Direct Workshop Consultation • IGI Certified Center",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-31.jpeg",
    "videoUrl": "/images/collections/piece-31.mp4",
    "tags": [
      "Oval Cut",
      "Diamond Solitaire",
      "Cathedral Setting",
      "Platinum Prongs",
      "18K Gold"
    ],
    "specs": {
      "weight": "3.9g",
      "carat": "2.05ct Center (D/VVS1)",
      "metal": "18K Yellow Gold Shank / Platinum Head",
      "craftsmanship": "Cathedral Goldsmithing"
    }
  },
  {
    "id": "piece-32",
    "title": "The Empress Round Brilliant Pavé Shoulder Solitaire Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay 14K Certified (Tag 14LR110)",
    "description": "Classic round brilliant diamond solitaire elevated on a tapered diamond-encrusted pavé shoulder band with open gallery for maximum light transmission.",
    "priceNote": "Direct Workshop Consultation • Certified Engagement Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-32.jpeg",
    "videoUrl": "/images/collections/piece-32.mp4",
    "tags": [
      "Round Brilliant",
      "Solitaire",
      "Pavé Shoulder",
      "Open Gallery",
      "14K Gold"
    ],
    "specs": {
      "weight": "3.7g",
      "carat": "1.85ct Total (1.30ct Center E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Four-Claw Solitaire Setting"
    }
  },
  {
    "id": "piece-33",
    "title": "The Sovereign Marquise-Cut Diamond Cathedral Ring",
    "category": "rings",
    "metalPurity": "18K White Gold / Platinum (London Assay Stamped)",
    "hallmarkText": "UK London Assay Office 18K Certified",
    "description": "Dramatic elongated marquise brilliant diamond set with V-shaped end caps to protect delicate points, flanked by graduated round diamond side stones.",
    "priceNote": "Direct Workshop Consultation • Bespoke Commission",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-33.jpeg",
    "videoUrl": "/images/collections/piece-33.mp4",
    "tags": [
      "Marquise Cut",
      "V-Cap Setting",
      "Cathedral Shoulders",
      "18K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.1g",
      "carat": "1.90ct Center (F/VS2)",
      "metal": "18K White Gold",
      "craftsmanship": "V-Cap Protective Bench Setting"
    }
  },
  {
    "id": "piece-34",
    "title": "The Royal Pear-Cut Diamond Teardrop Pavé Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "Official London Assay 14K (Tag 14LR115)",
    "description": "Stunning pear-shaped brilliant diamond with three-prong claw and V-tip cap, resting upon a floating diamond pavé band. Official inventory tag 14LR115.",
    "priceNote": "Direct Workshop Consultation • GIA Certified",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-34.jpeg",
    "videoUrl": "/images/collections/piece-34.mp4",
    "tags": [
      "Pear Cut",
      "Teardrop",
      "V-Tip Cap",
      "Floating Pavé",
      "14K Gold"
    ],
    "specs": {
      "weight": "3.8g",
      "carat": "1.75ct Center (E/VVS2)",
      "metal": "14K White Gold",
      "craftsmanship": "Teardrop Precision Claw Setting"
    }
  },
  {
    "id": "piece-35",
    "title": "The Regent Radiant-Cut Diamond Hidden Halo Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified (Tag 14LR103)",
    "description": "Crisp rectangular radiant-cut diamond combining the elegance of an emerald cut with brilliant sparkle, set with a concealed under-halo and pavé bridge.",
    "priceNote": "Direct Workshop Consultation • Certified Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-35.jpeg",
    "videoUrl": "/images/collections/piece-35.mp4",
    "tags": [
      "Radiant Cut",
      "Hidden Halo",
      "Pavé Bridge",
      "14K White Gold",
      "London Assay 14K"
    ],
    "specs": {
      "weight": "4.3g",
      "carat": "2.20ct Center (F/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Concealed Under-Halo Benchwork"
    }
  },
  {
    "id": "piece-36",
    "title": "The Sovereign Three-Stone Trilogy Diamond Ring",
    "category": "rings",
    "metalPurity": "18K White Gold / Platinum (London Assay Certified)",
    "hallmarkText": "UK London Assay Office 18K Stamped",
    "description": "Past, Present, and Future trilogy ring featuring a center round brilliant flanked by two perfectly proportioned tapered baguette diamonds.",
    "priceNote": "Direct Workshop Consultation • Trilogy Diamond Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-36.jpeg",
    "videoUrl": "/images/collections/piece-36.mp4",
    "tags": [
      "Three-Stone",
      "Trilogy",
      "Tapered Baguettes",
      "Round Brilliant",
      "18K Gold"
    ],
    "specs": {
      "weight": "4.5g",
      "carat": "2.35ct Total (1.50ct Center + 0.85ct Baguettes)",
      "metal": "18K White Gold / Platinum Prongs",
      "craftsmanship": "Precision Channel & Claw Assembly"
    }
  },
  {
    "id": "piece-37",
    "title": "The Crown Cushion Modified Halo Engagement Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K (Tag 14LR113)",
    "description": "Cushion-cut diamond with soft pillow silhouette, encircled by an airy floating halo that maximizes the stone's optical surface area. Tagged 14LR113.",
    "priceNote": "Direct Workshop Consultation • Certified Center",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-37.jpeg",
    "videoUrl": "/images/collections/piece-37.mp4",
    "tags": [
      "Cushion Cut",
      "Floating Halo",
      "Pillow Silhouette",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.0g",
      "carat": "1.80ct Center (G/VVS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Airy Floating Halo Construction"
    }
  },
  {
    "id": "piece-38",
    "title": "The Princess-Cut Quad-Prong Diamond Solitaire",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay Office 14K Certified (Tag 14LR106)",
    "description": "Sharp, fiery princess-cut square brilliant diamond anchored by heavy chevron corner prongs on a clean, mirror-polished knife-edge platinum shank.",
    "priceNote": "Direct Workshop Consultation • IGI Certified",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-38.jpeg",
    "videoUrl": "/images/collections/piece-38.mp4",
    "tags": [
      "Princess Cut",
      "Square Brilliant",
      "Chevron Prongs",
      "Knife-Edge",
      "14K Gold"
    ],
    "specs": {
      "weight": "4.1g",
      "carat": "1.65ct Center (D/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Chevron Corner Goldsmithing"
    }
  },
  {
    "id": "piece-39",
    "title": "The Sovereign Asscher-Cut Step-Faceted Solitaire Ring",
    "category": "rings",
    "metalPurity": "18K White Gold / Platinum (London Assay Stamped)",
    "hallmarkText": "Official London Assay 18K Certified",
    "description": "Art-deco inspired square emerald-cut (Asscher) diamond displaying captivating windmill facets, high crown angles, and double corner claw prongs.",
    "priceNote": "Direct Workshop Consultation • Rare Cut Diamond",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-39.jpeg",
    "videoUrl": "/images/collections/piece-39.mp4",
    "tags": [
      "Asscher Cut",
      "Step Cut",
      "Windmill Facets",
      "Double Claws",
      "18K Gold"
    ],
    "specs": {
      "weight": "4.6g",
      "carat": "2.40ct Center (E/VVS2)",
      "metal": "18K White Gold & Platinum",
      "craftsmanship": "Art Deco Step-Facet Bench Setting"
    }
  },
  {
    "id": "piece-40",
    "title": "The Imperial Oval Three-Row Micro-Pavé Statement Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified (Tag 14LR107)",
    "description": "Dominant oval brilliant diamond framed by three continuous rows of hand-set micro-pavé diamonds wrapping around the entire shank. Tagged 14LR107.",
    "priceNote": "Direct Workshop Consultation • Statement Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-40.jpeg",
    "videoUrl": "/images/collections/piece-40.mp4",
    "tags": [
      "Oval Cut",
      "Three-Row Pavé",
      "Micro-Pavé",
      "Statement Ring",
      "14K Gold"
    ],
    "specs": {
      "weight": "5.2g",
      "carat": "3.10ct Total (2.10ct Center + 1.00ct Pavé)",
      "metal": "14K Solid White Gold",
      "craftsmanship": "Triple-Row Microscope Pavé"
    }
  },
  {
    "id": "piece-41",
    "title": "The Royal 22ct Gold Hand-Carved Solitaire Band",
    "category": "rings",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Solid 22ct yellow gold dome band hand-engraved with floral scrolls, featuring a bezel-set round diamond center for traditional luxury wear.",
    "priceNote": "Direct Workshop Consultation • 22ct Gold Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-41.jpeg",
    "videoUrl": "/images/collections/piece-41.mp4",
    "tags": [
      "22ct Gold",
      "Hand-Carved",
      "Floral Scroll",
      "Bezel Set",
      "London Assay 916"
    ],
    "specs": {
      "weight": "8.6g",
      "carat": "0.75ct Center (F/VS1)",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Traditional Hand-Chasing & Bezel Setting"
    }
  },
  {
    "id": "piece-42",
    "title": "The Queen Victoria Diamond Eternity Eternity Band",
    "category": "rings",
    "metalPurity": "18K White Gold (London Assay Stamped)",
    "hallmarkText": "Official London Assay Office 18K Certified",
    "description": "Unbroken loop of matching emerald-cut diamonds totaling 4.5 carats, set in a low-profile shared-prong platinum channel for supreme daily comfort.",
    "priceNote": "Direct Workshop Consultation • Full Eternity Band",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-42.jpeg",
    "videoUrl": "/images/collections/piece-42.mp4",
    "tags": [
      "Eternity Band",
      "Emerald Cut",
      "Shared Prong",
      "Low Profile",
      "18K White Gold"
    ],
    "specs": {
      "weight": "5.8g",
      "carat": "4.50ct Total (F-G / VS1)",
      "metal": "18K White Gold / Platinum",
      "craftsmanship": "Continuous Shared-Prong Setting"
    }
  },
  {
    "id": "piece-43",
    "title": "The Sovereign Solitaire With Hidden Pink Sapphire Bridge",
    "category": "rings",
    "metalPurity": "18K White Gold / Platinum",
    "hallmarkText": "London Assay Office 18K Certified",
    "description": "Bespoke four-prong round brilliant diamond solitaire with secret bezel-set Ceylon pink sapphires embedded beneath the setting bridge.",
    "priceNote": "Direct Workshop Consultation • Bespoke Commission",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-43.jpeg",
    "videoUrl": "/images/collections/piece-43.mp4",
    "tags": [
      "Solitaire",
      "Pink Sapphire",
      "Secret Bridge",
      "Four Prong",
      "18K Gold"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.95ct Center Diamond + Secret Sapphires",
      "metal": "18K White Gold",
      "craftsmanship": "Secret Gemstone Bridge Setting"
    }
  },
  {
    "id": "piece-44",
    "title": "The Empress Cushion-Cut Split-Shoulder Diamond Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay 14K Certified",
    "description": "Sparkling cushion brilliant diamond suspended between sweeping split diamond pavé shoulders that merge seamlessly into a high-polish comfort shank.",
    "priceNote": "Direct Workshop Consultation • Split Shoulder Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-44.jpeg",
    "videoUrl": "/images/collections/piece-44.mp4",
    "tags": [
      "Cushion Cut",
      "Split Shoulder",
      "Diamond Pavé",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.4g",
      "carat": "1.85ct Center (E/VS2)",
      "metal": "14K White Gold",
      "craftsmanship": "Split-Shoulder Contour Benchwork"
    }
  },
  {
    "id": "piece-45",
    "title": "The Royal Marquise Double-Halo Statement Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified",
    "description": "Elongating marquise diamond enclosed by two graduated halos of micro-brilliant diamonds that create an impressive finger coverage profile.",
    "priceNote": "Direct Workshop Consultation • Statement Halo Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-45.jpeg",
    "videoUrl": "/images/collections/piece-45.mp4",
    "tags": [
      "Marquise Cut",
      "Double Halo",
      "Finger Coverage",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "5.0g",
      "carat": "2.65ct Total (1.50ct Center F/VVS2)",
      "metal": "14K Solid White Gold",
      "craftsmanship": "Double-Halo Facet Alignment"
    }
  },
  {
    "id": "piece-46",
    "title": "The Celestial Pear Diamond Cluster Cocktail Ring",
    "category": "rings",
    "metalPurity": "18K White Gold (London Assay Stamped)",
    "hallmarkText": "Official London Assay 18K Certified",
    "description": "Asymmetrical floral cluster cocktail ring featuring three pear-cut diamonds radiating outward alongside round brilliants in high-polish white gold.",
    "priceNote": "Direct Workshop Consultation • Cocktail Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-46.jpeg",
    "videoUrl": "/images/collections/piece-46.mp4",
    "tags": [
      "Cocktail Ring",
      "Pear Cluster",
      "Asymmetrical",
      "18K White Gold",
      "London Assay 18K"
    ],
    "specs": {
      "weight": "6.2g",
      "carat": "2.80ct Total Diamonds",
      "metal": "18K White Gold",
      "craftsmanship": "Cluster Multi-Claw Setting"
    }
  },
  {
    "id": "piece-47",
    "title": "The Sovereign Baguette Channel-Set Engagement Band",
    "category": "rings",
    "metalPurity": "18K Yellow Gold / Platinum (London Assay Certified)",
    "hallmarkText": "UK London Assay Office 18K Stamped",
    "description": "Two-tone bespoke ring featuring an oval diamond center flanked by straight baguette diamonds channel-set flush into an 18ct yellow gold band.",
    "priceNote": "Direct Workshop Consultation • Two-Tone Engagement",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-47.jpeg",
    "videoUrl": "/images/collections/piece-47.mp4",
    "tags": [
      "Two-Tone",
      "Oval Center",
      "Baguette Channel",
      "18K Yellow Gold",
      "Platinum"
    ],
    "specs": {
      "weight": "4.7g",
      "carat": "2.15ct Total (1.60ct Center + 0.55ct Baguettes)",
      "metal": "18K Yellow Gold & Platinum",
      "craftsmanship": "Flush Channel Stone Setting"
    }
  },
  {
    "id": "piece-48",
    "title": "The Regent Solitaire With Knife-Edge Diamond Band",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "London Assay Office 14K Certified",
    "description": "Dramatic knife-edge shank pavé-set on both facets leading up to a classic four-claw round brilliant diamond solitaire head.",
    "priceNote": "Direct Workshop Consultation • Knife-Edge Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-48.jpeg",
    "videoUrl": "/images/collections/piece-48.mp4",
    "tags": [
      "Knife-Edge",
      "Round Brilliant",
      "Dual-Facet Pavé",
      "14K Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "3.9g",
      "carat": "1.70ct Center (D/VS2)",
      "metal": "14K White Gold",
      "craftsmanship": "Dual-Facet Pavé Benchwork"
    }
  },
  {
    "id": "piece-49",
    "title": "The Princess Square-Halo Diamond Pavé Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "Official London Assay 14K Certified",
    "description": "Square modified princess brilliant centered inside a tight pavé halo with scallop-set round diamonds decorating the slim comfort band.",
    "priceNote": "Direct Workshop Consultation • Square Halo Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-49.jpeg",
    "videoUrl": "/images/collections/piece-49.mp4",
    "tags": [
      "Princess Cut",
      "Square Halo",
      "Scallop Set",
      "14K Gold",
      "London Assay 14K"
    ],
    "specs": {
      "weight": "4.0g",
      "carat": "1.90ct Total (1.35ct Center F/VVS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Scallop-Set Pavé Construction"
    }
  },
  {
    "id": "piece-50",
    "title": "The Sovereign Oval Halo With Diamond Scarf Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay 14K Certified",
    "description": "Oval brilliant diamond framed by a delicate halo and an under-gallery 'scarf' of diamonds visible from the side profile.",
    "priceNote": "Direct Workshop Consultation • Diamond Scarf Halo",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-50.jpeg",
    "videoUrl": "/images/collections/piece-50.mp4",
    "tags": [
      "Oval Cut",
      "Diamond Scarf",
      "Under-Gallery",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.3g",
      "carat": "2.15ct Total (1.60ct Center E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Under-Gallery Scarf Benchwork"
    }
  },
  {
    "id": "piece-51",
    "title": "The Imperial Radiant Three-Stone Trapezoid Ring",
    "category": "rings",
    "metalPurity": "18K White Gold / Platinum (London Assay Certified)",
    "hallmarkText": "London Assay Office 18K Certified",
    "description": "Magnificent radiant-cut center diamond accompanied by matched step-cut trapezoid side diamonds on a tapered solid platinum band.",
    "priceNote": "Direct Workshop Consultation • Three-Stone Trapezoid",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-51.jpeg",
    "videoUrl": "/images/collections/piece-51.mp4",
    "tags": [
      "Radiant Cut",
      "Trapezoid Diamonds",
      "Three-Stone",
      "Platinum Band",
      "18K Gold"
    ],
    "specs": {
      "weight": "5.1g",
      "carat": "2.85ct Total (2.00ct Center + 0.85ct Sides)",
      "metal": "Platinum / 18K White Gold",
      "craftsmanship": "Trapezoid Side Claw Alignment"
    }
  },
  {
    "id": "piece-52",
    "title": "The Royal Emerald-Cut Horizontal East-West Solitaire",
    "category": "rings",
    "metalPurity": "18K Yellow Gold (London Assay Certified)",
    "hallmarkText": "Official London Assay 18K Stamped",
    "description": "Modern chic orientation setting an emerald-cut diamond horizontally (East-West) in an all-around 18ct yellow gold rubover bezel band.",
    "priceNote": "Direct Workshop Consultation • East-West Solitaire",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-52.jpeg",
    "videoUrl": "/images/collections/piece-52.mp4",
    "tags": [
      "East-West",
      "Emerald Cut",
      "Rubover Bezel",
      "18K Yellow Gold",
      "London Assay 18K"
    ],
    "specs": {
      "weight": "4.9g",
      "carat": "1.75ct Center (F/VVS2)",
      "metal": "18K Yellow Gold",
      "craftsmanship": "Rubover Flush Bezel Setting"
    }
  },
  {
    "id": "piece-53",
    "title": "The Sovereign Pear-Cut Diamond Bypass Ribbon Ring",
    "category": "rings",
    "metalPurity": "14K White Gold (London Assay Stamped)",
    "hallmarkText": "UK London Assay 14K Certified",
    "description": "Fluid bypass ring setting where diamond pavé ribbons swirl gracefully around a tipped pear-cut diamond center stone.",
    "priceNote": "Direct Workshop Consultation • Bypass Ring",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-53.jpeg",
    "videoUrl": "/images/collections/piece-53.mp4",
    "tags": [
      "Pear Cut",
      "Bypass Ring",
      "Swirling Pavé",
      "14K White Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "4.2g",
      "carat": "1.65ct Center (E/VS1)",
      "metal": "14K White Gold",
      "craftsmanship": "Curved Ribbon Benchwork"
    }
  },
  {
    "id": "piece-54",
    "title": "The Crown Brilliant Diamond Triple Eternity Band",
    "category": "rings",
    "metalPurity": "18K White Gold (London Assay Certified)",
    "hallmarkText": "London Assay Office 18K Certified",
    "description": "Three interwoven bands of round brilliant diamonds symbolizing eternal love, handcrafted with microscope-assisted micro-claw setting.",
    "priceNote": "Direct Workshop Consultation • Triple Eternity Band",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-54.jpeg",
    "videoUrl": "/images/collections/piece-54.mp4",
    "tags": [
      "Triple Eternity",
      "Interwoven Bands",
      "Micro-Claw",
      "18K White Gold",
      "London Assay 18K"
    ],
    "specs": {
      "weight": "6.5g",
      "carat": "3.20ct Total Diamonds",
      "metal": "18K White Gold",
      "craftsmanship": "Triple-Interlock Assembly"
    }
  },
  {
    "id": "piece-55",
    "title": "The Atelier 22ct Solid Gold Heavy Cuban Curb Chains (39.8g - 62.8g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official UK London Assay Office 916",
    "description": "Solid-cast 22ct yellow gold Cuban curb chains individually weighed on Hayes workshop scales: 39.8g, 54.1g, 56.7g, and 62.8g with hand-beveled diamond-cut facets and double safety clasps.",
    "priceNote": "Direct Workshop Bullion Value • Sold by Certified Gram Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-55.jpeg",
    "videoUrl": "/images/collections/piece-55.mp4",
    "tags": [
      "22ct Gold",
      "Solid Cast",
      "Cuban Curb",
      "Bullion Weight",
      "London Assay 916"
    ],
    "specs": {
      "weight": "39.8g - 62.8g Verified",
      "metal": "22ct Solid Cast Gold",
      "craftsmanship": "Lost-Wax Precision Casting"
    }
  },
  {
    "id": "piece-56",
    "title": "The Hayes Workshop 22ct Solid Cast Heavy Cuban Chain (54.1g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped (Weigh-Slip 54.1g)",
    "description": "Substantial 22ct gold solid curb chain verified on jeweler scales at 54.1 grams. Features beveled diamond-cut chamfers and heavy box clasp with dual safety figure-eight catches.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-56.jpeg",
    "videoUrl": "/images/collections/piece-56.mp4",
    "tags": [
      "22ct Gold",
      "54.1 Grams",
      "Heavy Curb",
      "Box Clasp",
      "London Assay 916"
    ],
    "specs": {
      "weight": "54.1g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Hand-Assembled Heavy Links"
    }
  },
  {
    "id": "piece-57",
    "title": "The Masterpiece 22ct Solid Gold Bullion Curb Chain (62.8g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 916 Stamped (Weigh-Slip 62.8g)",
    "description": "Heavyweight 62.8-gram solid 22ct yellow gold curb chain. High-density bullion casting ensuring lifetime heirloom durability, crafted entirely in Hayes workshop.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-57.jpeg",
    "videoUrl": "/images/collections/piece-57.mp4",
    "tags": [
      "22ct Gold",
      "62.8 Grams",
      "Bullion Curb",
      "Hayes Workshop",
      "London Assay 916"
    ],
    "specs": {
      "weight": "62.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "High-Density Bullion Casting"
    }
  },
  {
    "id": "piece-58",
    "title": "The Classic 22ct Gold Daily Wear Cuban Curb Chain (39.8g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped (Weigh-Slip 39.8g)",
    "description": "The quintessential gentleman's or lady's daily curb chain in 22ct gold, precision weighed at 39.8 grams with smooth rounded edges that rest comfortably on the collar.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "video",
    "thumbnailUrl": "/images/collections/piece-58.jpeg",
    "videoUrl": "/images/collections/piece-58.mp4",
    "tags": [
      "22ct Gold",
      "39.8 Grams",
      "Daily Wear",
      "Cuban Curb",
      "London Assay"
    ],
    "specs": {
      "weight": "39.8g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Precision Link Calibration"
    }
  },
  {
    "id": "piece-59",
    "title": "The Sovereign 22ct Solid Gold Filigree Kada Bangle (50.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped (Weigh-Slip 50.0g)",
    "description": "Handcrafted 22ct yellow gold kada bangle featuring repoussé floret medallions, screw-pin safety lock, and deep relief hand-engraving.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-59.jpeg",
    "tags": [
      "22ct Gold",
      "Kada Bangle",
      "Screw Pin Lock",
      "Repoussé",
      "London Assay 916"
    ],
    "specs": {
      "weight": "50.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Traditional Kada Benchwork"
    }
  },
  {
    "id": "piece-60",
    "title": "The Sovereign 22ct Gold Floral Carved Dome Kada (52.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified (Weigh-Slip 52.0g)",
    "description": "Dome-profile solid 22ct gold kada bangle hand-chased with blooming lotus blossoms, rhodium-kissed accents, and heavy interior gold reinforcing core.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-60.jpeg",
    "tags": [
      "22ct Gold",
      "Dome Kada",
      "Hand-Chased",
      "Lotus Blossom",
      "London Assay"
    ],
    "specs": {
      "weight": "52.0g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Hand-Chased Relief Benchwork"
    }
  },
  {
    "id": "piece-61",
    "title": "The Atelier 22ct Solid Gold Curb Chain (56.7g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped (Weigh-Slip 56.7g)",
    "description": "56.7-gram heavy curb chain featuring mirror-polished top flats and diamond-faceted side bevels. Fitted with a heavy barrel clasp and twin safety latches.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-61.jpeg",
    "tags": [
      "22ct Gold",
      "56.7 Grams",
      "Diamond-Faceted",
      "Barrel Clasp",
      "London Assay 916"
    ],
    "specs": {
      "weight": "56.7g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Facet Diamond-Cut Polishing"
    }
  },
  {
    "id": "piece-62",
    "title": "The Imperial 22ct Gold Lion Crest Royal Kada",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Heavy ceremonial 22ct solid gold kada bangle crowned with sculpted lion head terminals, set with ruby-colored cabochon eyes and floral chasing.",
    "priceNote": "Direct Workshop Consultation • Imperial Kada",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-62.jpeg",
    "tags": [
      "22ct Gold",
      "Lion Head",
      "Ruby Eyes",
      "Ceremonial Kada",
      "London Assay 916"
    ],
    "specs": {
      "weight": "58.4g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Sculpted Terminal Repoussé"
    }
  },
  {
    "id": "piece-63",
    "title": "The Traditional 22ct Gold Four-Piece Bangles Set",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Stamped",
    "description": "Four matching 22ct yellow gold bangles with diamond-cut faceted borders and satin-finished center bands, designed to chime musically on the wrist.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-63.jpeg",
    "tags": [
      "22ct Gold",
      "Four Bangles",
      "Diamond-Cut",
      "Satin Finish",
      "London Assay"
    ],
    "specs": {
      "weight": "64.0g Total",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Precision Lathe Turning & Faceting"
    }
  },
  {
    "id": "piece-64",
    "title": "The Sovereign 22ct Gold Rope Chain (45.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Certified",
    "description": "Classic diamond-cut rope chain woven from solid 22ct gold wire, reflecting intense sparkle from every angle with heavy lobster clasp.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-64.jpeg",
    "tags": [
      "22ct Gold",
      "Rope Chain",
      "Diamond-Cut",
      "Solid Wire",
      "London Assay 916"
    ],
    "specs": {
      "weight": "45.0g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Solid Wire Rope Weaving"
    }
  },
  {
    "id": "piece-65",
    "title": "The Royal Temple 22ct Gold Embossed Kada",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Deeply carved temple jewellery kada with goddess Lakshmi motif in high relief, framed by antique granulated gold borders and hidden screw hinge.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-65.jpeg",
    "tags": [
      "22ct Gold",
      "Temple Jewellery",
      "Lakshmi Motif",
      "Screw Hinge",
      "London Assay"
    ],
    "specs": {
      "weight": "48.2g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Temple Repoussé Handcraft"
    }
  },
  {
    "id": "piece-66",
    "title": "The Atelier 22ct Solid Byzantine Chain (52.5g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Complex four-in-one interlocking Byzantine chain links crafted by hand from thick 22ct gold wire, presenting a luxurious squared profile.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-66.jpeg",
    "tags": [
      "22ct Gold",
      "Byzantine Chain",
      "Interlocking Links",
      "Square Profile",
      "London Assay 916"
    ],
    "specs": {
      "weight": "52.5g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Hand-Interlocked Byzantine Weaving"
    }
  },
  {
    "id": "piece-67",
    "title": "The Heritage 22ct Gold Elephant Terminal Kada",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Auspicious elephant head kada symbolizing royal strength and wisdom, hand-sculpted in solid 22ct yellow gold with textured trunk detailing.",
    "priceNote": "Direct Workshop Consultation • Heritage Kada",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-67.jpeg",
    "tags": [
      "22ct Gold",
      "Elephant Head",
      "Auspicious",
      "Solid Cast",
      "London Assay"
    ],
    "specs": {
      "weight": "55.0g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Sculpted Animalier Goldsmithing"
    }
  },
  {
    "id": "piece-68",
    "title": "The Sovereign 22ct Gold Hexagonal Link Chain (48.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped",
    "description": "Distinctive hexagonal geometric links hand-soldered and beveled in 22ct gold, catching the light with bold modern luxury.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-68.jpeg",
    "tags": [
      "22ct Gold",
      "Hexagonal Link",
      "Geometric Chain",
      "Solid Cast",
      "London Assay 916"
    ],
    "specs": {
      "weight": "48.0g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Geometric Link Fabrication"
    }
  },
  {
    "id": "piece-69",
    "title": "The Grand 22ct Gold Screw-Bangle Pair (42.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Stamped",
    "description": "Pair of slender yet solid 22ct gold daily kadas with secure screwdriver locking mechanism and diamond-cut starburst accents.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-69.jpeg",
    "tags": [
      "22ct Gold",
      "Screw Bangle",
      "Daily Kada",
      "Starburst Accents",
      "London Assay"
    ],
    "specs": {
      "weight": "42.0g Pair",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Precision Screw Mechanism"
    }
  },
  {
    "id": "piece-70",
    "title": "The Sovereign 22ct Gold Figaro Chain (41.5g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Certified",
    "description": "Classic three-and-one Figaro link cadence cast in solid 22ct gold, hand-polished to a mirror gloss with reinforced end tabs and safety catch.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-70.jpeg",
    "tags": [
      "22ct Gold",
      "Figaro Chain",
      "Classic Cadence",
      "Mirror Polish",
      "London Assay 916"
    ],
    "specs": {
      "weight": "41.5g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Precision Figaro Link Assembly"
    }
  },
  {
    "id": "piece-71",
    "title": "The Regal 22ct Gold Wire-Twisted Cuff Kada",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Stamped",
    "description": "Open cuff kada formed from seven hand-twisted 22ct gold wires bound together with polished gold wire bands and rounded ball caps.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-71.jpeg",
    "tags": [
      "22ct Gold",
      "Open Cuff",
      "Wire-Twisted",
      "Ball Caps",
      "London Assay"
    ],
    "specs": {
      "weight": "46.8g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Multi-Wire Twisted Goldsmithing"
    }
  },
  {
    "id": "piece-72",
    "title": "The Atelier 22ct Gold Anchor Mariner Chain (51.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped",
    "description": "Substantial marine anchor links with center bar reinforcement, offering exceptional tensile strength and classic nautical luxury in 22ct gold.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-72.jpeg",
    "tags": [
      "22ct Gold",
      "Mariner Chain",
      "Anchor Link",
      "Center Bar",
      "London Assay 916"
    ],
    "specs": {
      "weight": "51.0g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Reinforced Mariner Casting"
    }
  },
  {
    "id": "piece-73",
    "title": "The Imperial 22ct Gold Filigree Bangle Pair (44.5g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Matched pair of 22ct gold bridal kadas with delicate lace filigree center panels and hand-beaded milled rims.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-73.jpeg",
    "tags": [
      "22ct Gold",
      "Bangle Pair",
      "Lace Filigree",
      "Milled Rim",
      "London Assay"
    ],
    "specs": {
      "weight": "44.5g Pair",
      "metal": "22ct Yellow Gold",
      "craftsmanship": "Lace Filigree Benchwork"
    }
  },
  {
    "id": "piece-74",
    "title": "The Sovereign 22ct Gold Box-Link Heavy Chain (47.2g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Crisp four-sided box links assembled from 22ct gold, offering a smooth liquid drape and substantial weight on the neck.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-74.jpeg",
    "tags": [
      "22ct Gold",
      "Box Link",
      "Four-Sided",
      "Smooth Drape",
      "London Assay 916"
    ],
    "specs": {
      "weight": "47.2g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Precision Box Link Fabrication"
    }
  },
  {
    "id": "piece-75",
    "title": "The Antique 22ct Gold Matte Finish Kada (49.0g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 916 Stamped",
    "description": "Rich butter-yellow 22ct gold kada featuring a warm brushed matte finish with hand-engraved diamond-cut sunburst accents.",
    "priceNote": "Direct Workshop Price by Gram Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-75.jpeg",
    "tags": [
      "22ct Gold",
      "Matte Finish",
      "Sunburst Accents",
      "Butter Yellow",
      "London Assay"
    ],
    "specs": {
      "weight": "49.0g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Hand-Brushed Matte Benchwork"
    }
  },
  {
    "id": "piece-76",
    "title": "The Atelier 22ct Gold Franco Chain (53.8g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 916 Stamped",
    "description": "Tightly woven V-shaped Franco chain links in solid 22ct gold, resistant to kinking and providing a solid heavy drape.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-76.jpeg",
    "tags": [
      "22ct Gold",
      "Franco Chain",
      "V-Shaped Links",
      "Non-Kink",
      "London Assay 916"
    ],
    "specs": {
      "weight": "53.8g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Franco V-Link Casting"
    }
  },
  {
    "id": "piece-77",
    "title": "The Royal 22ct Gold Peacock Terminal Kada (51.5g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 916 Certified",
    "description": "Open bypass kada featuring crowned peacock heads facing each other, detailed with fine plumage engraving and green enamel accents.",
    "priceNote": "Direct Workshop Consultation • Royal Peacock Kada",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-77.jpeg",
    "tags": [
      "22ct Gold",
      "Peacock Heads",
      "Green Enamel",
      "Bypass Kada",
      "London Assay 916"
    ],
    "specs": {
      "weight": "51.5g",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Peacock Enameling & Repoussé"
    }
  },
  {
    "id": "piece-78",
    "title": "The Masterpiece 22ct Solid Gold Cuban Curb Chain (59.2g)",
    "category": "22ct-gold",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay Office 916 Stamped",
    "description": "59.2-gram certified scale weight 22ct gold Cuban curb chain, precision diamond-beveled in the Hayes workshop for maximum luxury presence.",
    "priceNote": "Direct Workshop Bullion Rate • Certified Scale Weight",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-78.jpeg",
    "tags": [
      "22ct Gold",
      "59.2 Grams",
      "Cuban Curb",
      "Diamond-Beveled",
      "London Assay 916"
    ],
    "specs": {
      "weight": "59.2g Verified",
      "metal": "22ct Solid Gold",
      "craftsmanship": "Master Jeweler Cuban Casting"
    }
  },
  {
    "id": "piece-79",
    "title": "The Imperial Uncut Diamond Polki Jadau Choker & Chandbalis",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold with Silver Foil Setting",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Syndicate uncut Polki diamonds set in 22ct yellow gold with traditional silver foil backings, natural emerald drop beads, and reverse meenakari enamel work.",
    "priceNote": "Direct Workshop Consultation • Heritage Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-79.jpeg",
    "tags": [
      "Polki Diamonds",
      "Jadau",
      "Zambian Emeralds",
      "Meenakari",
      "22ct Gold"
    ],
    "specs": {
      "weight": "115.0g",
      "carat": "18.50ct Uncut Polki Diamonds",
      "metal": "22ct Gold with Silver Foil",
      "craftsmanship": "Bikaner Royal Jadau & Meenakari"
    }
  },
  {
    "id": "piece-80",
    "title": "The Maharani Cabochon Emerald & Polki Navratna Haar",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay Office 22ct Hallmarked",
    "description": "Heirloom nine-gemstone Navratna necklace flanked by certified uncut polki diamonds, natural melon-carved emerald beads, and suspended pearl tassels.",
    "priceNote": "Direct Workshop Consultation • Imperial Commission",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-80.jpeg",
    "tags": [
      "Polki",
      "Navratna",
      "Melon Emeralds",
      "South Sea Pearls",
      "London Assay"
    ],
    "specs": {
      "weight": "138.0g",
      "carat": "24.00ct Polki & Certified Gemstones",
      "metal": "22ct Imperial Gold",
      "craftsmanship": "Royal Court Navratna Setting"
    }
  },
  {
    "id": "piece-81",
    "title": "The Royal Nizam Rose-Cut Diamond & Ruby Choker",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel",
    "hallmarkText": "Traditional 22ct Hallmark Certified",
    "description": "Hyderabadi Nizam-inspired high choker featuring flat-cut polki diamonds framed by pigeon-blood Burmese rubies and hand-knotted pearl seed strings.",
    "priceNote": "Direct Workshop Consultation • Nizam Heritage Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-81.jpeg",
    "tags": [
      "Polki",
      "Burmese Rubies",
      "Nizam Choker",
      "Seed Pearls",
      "22ct Gold"
    ],
    "specs": {
      "weight": "122.5g",
      "carat": "14.20ct Polki & 8.50ct Rubies",
      "metal": "22ct Gold",
      "craftsmanship": "Nizam Court Jadau Benchwork"
    }
  },
  {
    "id": "piece-82",
    "title": "The Peacock Garden Antique Polki Pendant Set",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Fine Enamel",
    "hallmarkText": "UK London Assay 22ct Hallmarked",
    "description": "Majestic peacock medallion featuring open-cut polki diamonds, translucent green enamel plumage, and suspended baroque natural pearl drops.",
    "priceNote": "Direct Workshop Consultation • Antique Polki Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-82.jpeg",
    "tags": [
      "Polki",
      "Peacock Pendant",
      "Green Enamel",
      "Baroque Pearls",
      "22ct Gold"
    ],
    "specs": {
      "weight": "89.4g",
      "carat": "11.80ct Uncut Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Open-Back Polki Goldsmithing"
    }
  },
  {
    "id": "piece-83",
    "title": "The Imperial Jadau Polki Statement Kada Pair",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 22ct Certified",
    "description": "Pair of royal kadas studded with large uncut syndicate polki diamonds on the outer rim and adorned with intricate red and green meenakari on the inner sleeve.",
    "priceNote": "Direct Workshop Consultation • Polki Kada Pair",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-83.jpeg",
    "tags": [
      "Polki",
      "Jadau Kadas",
      "Meenakari",
      "Syndicate Diamonds",
      "22ct Gold"
    ],
    "specs": {
      "weight": "96.0g Pair",
      "carat": "16.00ct Total Polki",
      "metal": "22ct Gold",
      "craftsmanship": "Dual-Sided Jadau & Enameling"
    }
  },
  {
    "id": "piece-84",
    "title": "The Jodhpur Royal Polki & Sapphire Haar",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold with Silver Foil Setting",
    "hallmarkText": "Official Traditional 22ct Hallmarked",
    "description": "Multi-layered festoon haar with uncut polki diamonds converging into five natural royal blue Ceylon sapphire cabochons and emerald droplets.",
    "priceNote": "Direct Workshop Consultation • Jodhpur Royal Haar",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-84.jpeg",
    "tags": [
      "Polki",
      "Ceylon Sapphires",
      "Royal Haar",
      "Festoon",
      "22ct Gold"
    ],
    "specs": {
      "weight": "145.0g",
      "carat": "22.50ct Polki + 12.0ct Sapphires",
      "metal": "22ct Gold",
      "craftsmanship": "Jodhpur Royal Jadau Setting"
    }
  },
  {
    "id": "piece-85",
    "title": "The Mughal Crescent Polki Chandbalis",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 22ct Certified",
    "description": "Spectacular crescent moon chandelier earrings set with uncut polki diamonds, dangling pearl clusters, and emerald bead drops.",
    "priceNote": "Direct Workshop Consultation • Polki Chandbalis",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-85.jpeg",
    "tags": [
      "Polki Chandbalis",
      "Crescent Moon",
      "Pearl Clusters",
      "Emerald Drops",
      "22ct Gold"
    ],
    "specs": {
      "weight": "48.6g Pair",
      "carat": "8.40ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Mughal Crescent Setting"
    }
  },
  {
    "id": "piece-86",
    "title": "The Jaipur Court Emerald-Bead Polki Choker",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold with Silver Foil Setting",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Broad collar necklace composed of seven graduated rows of Zambian emerald beads accented with gold polki medallions and pearl borders.",
    "priceNote": "Direct Workshop Consultation • Jaipur Court Choker",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-86.jpeg",
    "tags": [
      "Polki",
      "Zambian Emeralds",
      "Beaded Choker",
      "Jaipur Court",
      "22ct Gold"
    ],
    "specs": {
      "weight": "135.2g",
      "carat": "15.00ct Polki + 95.0ct Emerald Beads",
      "metal": "22ct Gold",
      "craftsmanship": "Multi-Row Gemstone Stranding & Jadau"
    }
  },
  {
    "id": "piece-87",
    "title": "The Royal Kundan Lotus Flower Medallion Suite",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 22ct Hallmarked",
    "description": "Kundan-set lotus flower necklace with pure 24ct gold kundan foiling, surrounded by natural ruby cabochons and matching statement earrings.",
    "priceNote": "Direct Workshop Consultation • Lotus Kundan Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-87.jpeg",
    "tags": [
      "Kundan",
      "24ct Foil",
      "Ruby Cabochons",
      "Lotus Motif",
      "22ct Gold"
    ],
    "specs": {
      "weight": "118.0g",
      "carat": "12.50ct Kundan & 6.80ct Rubies",
      "metal": "22ct Gold & 24ct Kundan Foil",
      "craftsmanship": "Pure Kundan Foil Pressure Setting"
    }
  },
  {
    "id": "piece-88",
    "title": "The Maharawal Antique Polki & Pearl Matha Patti",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 22ct Certified",
    "description": "Regal bridal hair ornament (Matha Patti) with dual rows of uncut polki diamonds, suspended micro-pearl drops, and an ornate central crescent maang tikka.",
    "priceNote": "Direct Workshop Consultation • Polki Matha Patti",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-88.jpeg",
    "tags": [
      "Polki",
      "Matha Patti",
      "Bridal Hair",
      "Micro-Pearls",
      "22ct Gold"
    ],
    "specs": {
      "weight": "62.5g",
      "carat": "9.20ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Articulated Headpiece Goldsmithing"
    }
  },
  {
    "id": "piece-89",
    "title": "The Imperial Rose-Cut Diamond Floral Jadau Collar",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold & Silver Foil",
    "hallmarkText": "Traditional 22ct Jadau Stamped",
    "description": "Scintillating rose-cut diamond flowerheads linked with articulated gold joints, backed by royal blue and white Varanasi enamel.",
    "priceNote": "Direct Workshop Consultation • Varanasi Enamel Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-89.jpeg",
    "tags": [
      "Rose-Cut",
      "Varanasi Enamel",
      "Floral Jadau",
      "Articulated",
      "22ct Gold"
    ],
    "specs": {
      "weight": "112.4g",
      "carat": "16.80ct Rose-Cut Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Varanasi Gulabi Meenakari"
    }
  },
  {
    "id": "piece-90",
    "title": "The Royal Polki Diamond Hathphool Bangle Suite",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 22ct Certified",
    "description": "Bespoke bridal hand-ornament featuring five polki diamond rings connected by delicate pearl and gold chains to a central floral medallion and cuff.",
    "priceNote": "Direct Workshop Consultation • Polki Hathphool",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-90.jpeg",
    "tags": [
      "Polki",
      "Hathphool",
      "Bridal Handpiece",
      "Pearl Chains",
      "22ct Gold"
    ],
    "specs": {
      "weight": "74.0g",
      "carat": "7.50ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Articulated Hathphool Construction"
    }
  },
  {
    "id": "piece-91",
    "title": "The Sovereign Polki & Ruby Cabochon Choker",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 22ct Stamped",
    "description": "High collar choker with alternating uncut polki diamonds and glowing Burmese ruby cabochons, finished with hand-braided adjustable silk dori.",
    "priceNote": "Direct Workshop Consultation • Polki Ruby Choker",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-91.jpeg",
    "tags": [
      "Polki",
      "Burmese Rubies",
      "Silk Dori",
      "Cabochon",
      "22ct Gold"
    ],
    "specs": {
      "weight": "108.6g",
      "carat": "14.00ct Polki + 10.50ct Rubies",
      "metal": "22ct Gold",
      "craftsmanship": "Alternating Gemstone Jadau"
    }
  },
  {
    "id": "piece-92",
    "title": "The Amber Fort Antique Polki Festoon Necklace",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold with Silver Foil Setting",
    "hallmarkText": "Official 22ct Heritage Certified",
    "description": "Triple-scallop festoon necklace adorned with syndicate polki diamonds, dangling natural Basra pearl drops, and green tourmaline beads.",
    "priceNote": "Direct Workshop Consultation • Amber Fort Suite",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-92.jpeg",
    "tags": [
      "Polki",
      "Basra Pearls",
      "Tourmaline Beads",
      "Festoon",
      "22ct Gold"
    ],
    "specs": {
      "weight": "126.0g",
      "carat": "19.20ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Antique Rajputana Benchwork"
    }
  },
  {
    "id": "piece-93",
    "title": "The Regal Polki Diamond Passa (Jhoomar)",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 22ct Stamped",
    "description": "Opulent side headpiece (Passa/Jhoomar) featuring a chandelier fan of uncut polki diamonds fringed with seed pearls and ruby droplets.",
    "priceNote": "Direct Workshop Consultation • Royal Passa",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-93.jpeg",
    "tags": [
      "Polki",
      "Passa",
      "Jhoomar",
      "Seed Pearls",
      "Ruby Droplets",
      "22ct Gold"
    ],
    "specs": {
      "weight": "44.2g",
      "carat": "6.80ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Traditional Fan Passa Goldsmithing"
    }
  },
  {
    "id": "piece-94",
    "title": "The Imperial Emerald-Tipped Polki Statement Ring",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "London Assay Office 22ct Certified",
    "description": "Oversized cocktail ring showcasing a magnificent central polki diamond surrounded by petal-shaped uncut diamonds and tipped with Zambian emeralds.",
    "priceNote": "Direct Workshop Consultation • Statement Polki Ring",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-94.jpeg",
    "tags": [
      "Polki Ring",
      "Emerald Tipped",
      "Cocktail Ring",
      "22ct Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "18.5g",
      "carat": "5.50ct Total Polki + Emeralds",
      "metal": "22ct Gold",
      "craftsmanship": "High-Relief Jadau Setting"
    }
  },
  {
    "id": "piece-95",
    "title": "The Royal Rajasthani Polki Meenakari Kada",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "Official London Assay 22ct Certified",
    "description": "Single statement kada with outer face studded with uncut polki diamonds in diamond-faceted bezels, and inner face painted with peacock meenakari.",
    "priceNote": "Direct Workshop Consultation • Rajasthani Kada",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-95.jpeg",
    "tags": [
      "Polki Kada",
      "Meenakari",
      "Peacock Enamel",
      "22ct Gold",
      "London Assay"
    ],
    "specs": {
      "weight": "53.2g",
      "carat": "8.90ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Inner Meenakari & Outer Jadau"
    }
  },
  {
    "id": "piece-96",
    "title": "The Grand Darbar Polki & South Sea Pearl Choker",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold with Silver Foil Setting",
    "hallmarkText": "Traditional 22ct Jadau Assay Certified",
    "description": "Broad court collar choker with nine square polki cartouches fringed by luminous AAA South Sea cultured pearls and miniature gold jhumkis.",
    "priceNote": "Direct Workshop Consultation • Darbar Pearl Choker",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-96.jpeg",
    "tags": [
      "Polki",
      "South Sea Pearls",
      "Darbar Choker",
      "Mini Jhumkis",
      "22ct Gold"
    ],
    "specs": {
      "weight": "132.8g",
      "carat": "17.40ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Court-Style Cartouche Mounting"
    }
  },
  {
    "id": "piece-97",
    "title": "The Antique Polki Diamond Mangalsutra Suite",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold (916 Hallmarked)",
    "hallmarkText": "UK London Assay 22ct Stamped",
    "description": "Auspicious traditional Mangalsutra featuring a polki diamond sunburst pendant strung on double strands of black spinel and 22ct gold beads.",
    "priceNote": "Direct Workshop Consultation • Polki Mangalsutra",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-97.jpeg",
    "tags": [
      "Polki",
      "Mangalsutra",
      "Sunburst Pendant",
      "Black Spinel",
      "22ct Gold"
    ],
    "specs": {
      "weight": "28.5g",
      "carat": "3.20ct Polki Diamonds",
      "metal": "22ct Gold",
      "craftsmanship": "Auspicious Black-Bead Stranding & Setting"
    }
  },
  {
    "id": "piece-98",
    "title": "The Sovereign Imperial Polki Heritage Masterpiece Suite",
    "category": "polki-heritage",
    "metalPurity": "22ct Gold with Silver Foil Setting",
    "hallmarkText": "Official Traditional 22ct Hallmarked",
    "description": "The magnum opus of our heritage collection: full bridal ensemble comprising a multi-tier Polki choker, matching chandbalis, and maang tikka with over 20 carats of uncut syndicate diamonds.",
    "priceNote": "Direct Workshop Consultation • Imperial Masterpiece",
    "mediaType": "image",
    "thumbnailUrl": "/images/collections/piece-98.jpeg",
    "tags": [
      "Polki Masterpiece",
      "Multi-Tier Choker",
      "Chandbalis",
      "Maang Tikka",
      "22ct Gold"
    ],
    "specs": {
      "weight": "175.0g",
      "carat": "22.80ct Syndicate Polki",
      "metal": "22ct Royal Gold",
      "craftsmanship": "Master Goldsmith Royal Polki Suite"
    }
  }
];
