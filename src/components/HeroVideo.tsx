import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { assetUrl } from '../utils/media';
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [source] = useState(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return reduced || connection?.saveData ? '' : (matchMedia('(max-width: 767px)').matches && profile.mobileHeroVideo || profile.heroVideo);
  });
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    void video.play().catch(() => { /* Poster remains visible if autoplay is blocked. */ });
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => { if (media.matches) video.pause(); };
    media.addEventListener('change', stop);
    return () => { media.removeEventListener('change', stop); video.pause(); };
  }, [source]);
  return <><div className="hero-atmosphere" aria-hidden="true"><div className="light-beam"/><div className="horizon"/><div className="grain"/></div>
    {profile.heroPoster && <img className="hero-poster" src={assetUrl(profile.heroPoster)} alt=""/>}
    {source && !failed && <video ref={ref} className="hero-video" autoPlay muted loop playsInline preload="metadata" poster={assetUrl(profile.heroPoster)} style={{ objectPosition: matchMedia('(max-width: 767px)').matches ? profile.mobileVideoPosition : profile.videoPosition }} onError={() => setFailed(true)}><source src={assetUrl(source)} type="video/mp4"/></video>}
    <div className="hero-shade"/>
  </>;
}
