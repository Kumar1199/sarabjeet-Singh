import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { assetUrl } from '../utils/media';

export default function AboutVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => {
      if (visible && !motion.matches) void video.play().catch(() => { /* Retain poster if autoplay is blocked. */ });
      else video.pause();
    };
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; update(); });
    observer.observe(video);
    motion.addEventListener('change', update);
    return () => { observer.disconnect(); motion.removeEventListener('change', update); video.pause(); };
  }, [enabled]);
  if (!enabled || failed) return <img src={assetUrl(profile.aboutPoster)} alt="A still from Sarabjeet Singh's About film" loading="lazy"/>;
  return <video ref={ref} className="about-video" aria-label="About Sarabjeet Singh — silent film" autoPlay muted loop playsInline preload="metadata" poster={assetUrl(profile.aboutPoster)} onError={() => setFailed(true)}><source src={assetUrl(profile.aboutVideo)} type="video/mp4"/></video>;
}
