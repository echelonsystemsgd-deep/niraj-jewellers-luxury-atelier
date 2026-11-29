import sharp from "sharp";
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";

async function buildMasterOg() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const tempSnap = path.resolve("public/temp_live_capture.png");

  console.log("1. Capturing latest live website layout...");
  try {
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--force-device-scale-factor=1",
      `--screenshot=${tempSnap}`,
      "--window-size=1200,900",
      "--hide-scrollbars",
      "--virtual-time-budget=6000",
      "https://www.niraj-jewellers.co.uk/"
    ];
    spawnSync(chromePath, args, { stdio: "inherit" });
  } catch (e) {
    console.log("Live capture warning, using local buffer:", e.message);
  }

  const src = fs.existsSync(tempSnap)
    ? tempSnap
    : "C:/Users/Deepg/.gemini/antigravity/brain/fcf04a51-0e00-472a-80e0-a9d874da59c9/test_1300.png";

  const p1Path = path.resolve("public/images/collections/piece-reel-01.jpeg");
  const p2Path = path.resolve("public/images/collections/piece-reel-04.jpeg");
  const p3Path = path.resolve("public/images/collections/piece-reel-06.jpeg");

  console.log("2. Cropping and composing master luxury card...");
  // 1. Crop Top Header & Review Pill & Headline (height 390)
  const topHeader = await sharp(src)
    .extract({ left: 0, top: 0, width: 1200, height: 390 })
    .toBuffer();

  // 2. Format 3 jewelry tiles: 356 x 200 each, with 1px gold border
  const borderSvg = `
    <svg width="356" height="200" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="355" height="199" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.6"/>
    </svg>
  `;
  const borderBuf = Buffer.from(borderSvg);

  const tile1 = await sharp(p1Path)
    .resize(356, 200, { fit: "cover", position: "center" })
    .composite([{ input: borderBuf, top: 0, left: 0 }])
    .toBuffer();

  const tile2 = await sharp(p2Path)
    .resize(356, 200, { fit: "cover", position: "center" })
    .composite([{ input: borderBuf, top: 0, left: 0 }])
    .toBuffer();

  const tile3 = await sharp(p3Path)
    .resize(356, 200, { fit: "cover", position: "center" })
    .composite([{ input: borderBuf, top: 0, left: 0 }])
    .toBuffer();

  // Bottom row with cards & captions
  const labelsSvg = `
    <svg width="1200" height="235" xmlns="http://www.w3.org/2000/svg">
      <text x="32" y="222" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="600" fill="#8C6212" letter-spacing="1.5">22CT GOLD MOUNT · NATURAL SPECIMEN</text>
      <text x="422" y="222" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="600" fill="#8C6212" letter-spacing="1.5">18CT WHITE GOLD &amp; PLATINUM TRILOGY</text>
      <text x="812" y="222" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="600" fill="#8C6212" letter-spacing="1.5">14K WHITE GOLD DIAMOND PAVÉ HALO</text>
    </svg>
  `;
  const labelsBuf = Buffer.from(labelsSvg);

  const bottomRow = await sharp({
    create: {
      width: 1200,
      height: 240,
      channels: 4,
      background: "#FAF9F5"
    }
  })
    .composite([
      { input: tile1, top: 5, left: 32 },
      { input: tile2, top: 5, left: 422 },
      { input: tile3, top: 5, left: 812 },
      { input: labelsBuf, top: 0, left: 0 }
    ])
    .png()
    .toBuffer();

  // 3. Composite into final 1200x630
  const finalPng = await sharp({
    create: {
      width: 1200,
      height: 630,
      channels: 4,
      background: "#FAF9F5"
    }
  })
    .composite([
      { input: topHeader, top: 0, left: 0 },
      { input: bottomRow, top: 390, left: 0 }
    ])
    .png({ quality: 100, compressionLevel: 9 })
    .toBuffer();

  const finalJpg = await sharp(finalPng)
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();

  // Save to all target files
  const targets = [
    path.resolve("public/og-image.jpg"),
    path.resolve("public/og-snapshot.jpg"),
    path.resolve("public/og-image.png"),
    path.resolve("app/opengraph-image.png"),
    path.resolve("app/twitter-image.png"),
  ];

  for (const t of targets) {
    if (t.endsWith(".jpg")) {
      fs.writeFileSync(t, finalJpg);
    } else {
      fs.writeFileSync(t, finalPng);
    }
    console.log(`✓ Generated ${t} (${(fs.statSync(t).size / 1024).toFixed(1)} KB)`);
  }

  // Cleanup temp
  if (fs.existsSync(tempSnap)) fs.unlinkSync(tempSnap);

  console.log("Master Luxury OG generation complete!");
}

buildMasterOg().catch((e) => console.error(e));
