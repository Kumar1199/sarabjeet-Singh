import { useState } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { assetUrl, thumbnailUrl } from '../utils/media';
export default function ProjectCard({ project, total }: { project: Project; total: number }) {
  const [attempt, setAttempt] = useState(project.thumbnail ? -1 : 0);
  return <a className="project-card reveal" href={project.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — watch on YouTube (opens in a new tab)`}><div className="project-image">
    {attempt < 3 ? <img src={attempt === -1 ? assetUrl(project.thumbnail || '') : thumbnailUrl(project.youtubeId, attempt)} alt={`YouTube thumbnail for ${project.title}`} loading="lazy" decoding="async" onError={() => setAttempt(a => a + 1)} onLoad={e => { if (e.currentTarget.naturalWidth <= 120) setAttempt(a => a + 1); }}/> : <div className="thumbnail-fallback"><span>SELECTED WORK</span><strong>{project.id}</strong></div>}
    <span className="project-number">{project.id} / {String(total).padStart(2, '0')}</span><span className="play-icon"><Play size={20} fill="currentColor" strokeWidth={1}/></span><span className="watch">WATCH ON YOUTUBE <ArrowUpRight size={15}/></span></div><div className="project-caption"><h3>{project.title}</h3><ArrowUpRight size={20}/></div></a>;
}
