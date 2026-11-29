import fs from 'fs';
import path from 'path';
import ffmpeg from 'ffmpeg-static';
import { execSync } from 'child_process';

const targetDir = path.join('public', 'images', 'collections');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Clean target directory
for (const f of fs.readdirSync(targetDir)) {
  const p = path.join(targetDir, f);
  if (fs.statSync(p).isDirectory()) {
    fs.rmSync(p, { recursive: true, force: true });
  } else {
    fs.unlinkSync(p);
  }
}

// 1. Process 47 Unique Videos
const videoPreviews = JSON.parse(fs.readFileSync('scripts/video-previews.json', 'utf8'));
const videoDups = JSON.parse(fs.readFileSync('scripts/video-duplicates.json', 'utf8'));
const duplicateVideoIndices = new Set();
videoDups.forEach(pair => {
  if (pair.distance <= 1) duplicateVideoIndices.add(pair.vidB.index);
});

const uniqueVideos = videoPreviews.filter(v => !duplicateVideoIndices.has(v.index));
console.log(`Processing ${uniqueVideos.length} unique video pieces...`);

const videoPieces = [];
for (let i = 0; i < uniqueVideos.length; i++) {
  const numStr = String(i + 1).padStart(2, '0');
  const id = `piece-reel-${numStr}`;
  const vidSrc = path.join('public', uniqueVideos[i].video);
  const vidDest = path.join(targetDir, `${id}.mp4`);
  const stillDest = path.join(targetDir, `${id}.jpeg`);

  // Copy video
  fs.copyFileSync(vidSrc, vidDest);

  // Extract fresh frame directly from the copied video at 0.5s or 0.0s
  try {
    execSync(`"${ffmpeg}" -y -ss 0.5 -i "${vidDest}" -vframes 1 -q:v 2 "${stillDest}"`, { stdio: 'pipe' });
  } catch {
    execSync(`"${ffmpeg}" -y -ss 0.0 -i "${vidDest}" -vframes 1 -q:v 2 "${stillDest}"`, { stdio: 'pipe' });
  }

  videoPieces.push({
    id,
    videoFile: uniqueVideos[i].video,
    videoUrl: `/images/collections/${id}.mp4`,
    thumbnailUrl: `/images/collections/${id}.jpeg`,
    mediaType: "video"
  });
}

// 2. Process 97 Unique Photos
const publicFiles = fs.readdirSync('public');
const trueSystemFiles = [
  'apple-touch-icon.png', 'browserconfig.xml', 'favicon.ico', 'favicon.svg',
  'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png',
  'logo.svg', 'mstile-150x150.png', 'NIRAJ_LOGO.eps', 'NIRAJ_LOGO9.png',
  'safari-pinned-tab.svg', 'site.webmanifest'
];
const rawPhotos = publicFiles.filter(f => f.match(/\.(jpeg|jpg|png|webp)$/i) && !trueSystemFiles.includes(f)).sort();

// Omit index 64 (which is duplicate of index 4)
const uniquePhotos = rawPhotos.filter((f, i) => i !== 64);
console.log(`Processing ${uniquePhotos.length} unique photo pieces...`);

const photoPieces = [];
for (let i = 0; i < uniquePhotos.length; i++) {
  const numStr = String(i + 1).padStart(2, '0');
  const id = `piece-still-${numStr}`;
  const photoSrc = path.join('public', uniquePhotos[i]);
  const photoDest = path.join(targetDir, `${id}.jpeg`);

  fs.copyFileSync(photoSrc, photoDest);

  photoPieces.push({
    id,
    photoFile: uniquePhotos[i],
    thumbnailUrl: `/images/collections/${id}.jpeg`,
    videoUrl: undefined,
    mediaType: "image"
  });
}

console.log(`Total active pieces deployed to disk: ${videoPieces.length + photoPieces.length}`);

fs.writeFileSync('scripts/catalog-map.json', JSON.stringify({ videoPieces, photoPieces }, null, 2), 'utf8');
