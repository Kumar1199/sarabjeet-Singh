import { spawnSync } from 'node:child_process';
import { copyFile, mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import bundledFfmpeg from 'ffmpeg-static';
const input = process.argv[2];
const mobile = process.argv.includes('--mobile');
const about = process.argv.includes('--about');
if (!input) { console.log('Usage: npm run prepare-media -- "C:\\path\\to\\video.mp4" [--mobile]'); process.exit(1); }
const source = path.resolve(input);
const info = await stat(source);
if (!info.isFile()) throw new Error('Input must be a video file.');
const name = about ? 'about' : mobile ? 'hero-mobile' : 'hero';
await mkdir('public/videos', { recursive: true });
await mkdir('public/images', { recursive: true });
const output = path.resolve(`public/videos/${name}.mp4`);
if (source.toLowerCase() === output.toLowerCase()) throw new Error('Choose an original source outside the output path; originals are never overwritten.');
const ffmpegCommand = bundledFfmpeg || 'ffmpeg';
const ffmpeg = spawnSync(ffmpegCommand, ['-version'], { windowsHide: true }).status === 0;
if (ffmpeg) {
  const result = spawnSync(ffmpegCommand, ['-y', '-i', source, '-vf', about ? 'scale=w=min(1280\\,iw):h=min(1280\\,ih):force_original_aspect_ratio=decrease:force_divisible_by=2' : mobile ? 'scale=w=min(720\\,iw):h=-2' : 'scale=w=min(1920\\,iw):h=-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', output], { stdio: 'inherit', windowsHide: true });
  if (result.status !== 0) throw new Error('Video conversion failed; configuration was not changed.');
} else {
  const file = await readFile(source);
  if (path.extname(source).toLowerCase() !== '.mp4' || file.subarray(4, 8).toString() !== 'ftyp') throw new Error('FFmpeg is unavailable. Supply a compatible H.264 MP4.');
  if (info.size >= 100 * 1024 * 1024) throw new Error('Video exceeds GitHub file limit. Install FFmpeg to optimize before adding it.');
  await copyFile(source, output);
  console.warn('MP4 container verified. FFmpeg unavailable: H.264 codec compatibility must be checked manually.');
}
if ((await stat(output)).size >= 100 * 1024 * 1024) throw new Error('Optimized file still exceeds 100 MiB; use a shorter clip or higher CRF.');
let config = await readFile('src/data/profile.ts', 'utf8');
const key = about ? 'aboutVideo' : mobile ? 'mobileHeroVideo' : 'heroVideo';
config = config.replace(new RegExp(`${key}: '[^']*'`), `${key}: 'videos/${name}.mp4'`);
if (!mobile && ffmpeg) {
  const poster = spawnSync(ffmpegCommand, ['-y', '-i', output, '-frames:v', '1', '-vf', 'scale=w=min(1920\\,iw):h=-2', `public/images/${name}-poster.webp`], { stdio: 'inherit', windowsHide: true });
  if (poster.status === 0) config = config.replace(new RegExp(`${about ? 'aboutPoster' : 'heroPoster'}: '[^']*'`), `${about ? 'aboutPoster' : 'heroPoster'}: 'images/${name}-poster.webp'`);
}
await writeFile('src/data/profile.ts', config);
console.log(`Prepared ${output}; original preserved. Profile configuration updated.`);
