import { mkdir, writeFile } from 'node:fs/promises';
const ids = ['FFSsz4vSMuU', 'JDWMIP7gzAY', 'rpJR38OFyVQ', 'EizJf8FBCWI', 'X92SNeUq9m8', 'pK1RpOS3cg4', 'ZPTDpISDEV4', 'oKh6DwXmHRo', 'Y-AGEA3J7Ow', 'GB_sWisM0Wg', 'YW_DMs3VIGY', '1vS2sZEkZvo'];
await mkdir('public/images/projects', { recursive: true });
const projects = await Promise.all(ids.map(async (youtubeId, index) => {
  const id = String(index + 1).padStart(2, '0');
  const project = { id, title: `Project ${id}`, youtubeId, youtubeUrl: `https://www.youtube.com/watch?v=${youtubeId}` };
  try {
    const response = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(project.youtubeUrl)}&format=json`, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const metadata = await response.json();
    if (typeof metadata.title === 'string' && metadata.title.trim()) project.title = metadata.title.trim();
    console.log(`${id}: ${project.title}`);
  } catch (error) { console.warn(`${id}: metadata unavailable (${error.message}); keeping neutral title.`); }
  for (const quality of ['maxresdefault', 'sddefault', 'hqdefault']) {
    try {
      const response = await fetch(`https://i.ytimg.com/vi/${youtubeId}/${quality}.jpg`, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) continue;
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length < 5000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) continue;
      const filename = `images/projects/${youtubeId}.jpg`;
      await writeFile(`public/${filename}`, bytes);
      project.thumbnail = filename;
      console.log(`${id}: saved public thumbnail (${bytes.length} bytes)`);
      break;
    } catch { /* Browser retains the remote quality fallbacks. */ }
  }
  return project;
}));
await writeFile('src/data/projects.ts', `export interface Project { id: string; title: string; youtubeId: string; youtubeUrl: string; thumbnail?: string; category?: string; role?: string; year?: string; description?: string }\nexport const projects: Project[] = ${JSON.stringify(projects, null, 2)};\n`);
