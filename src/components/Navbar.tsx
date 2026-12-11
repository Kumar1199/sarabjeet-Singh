import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
const items = ['Home', 'About', 'Work', 'Contact'];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll(); window.addEventListener('scroll', scroll, { passive: true });
    const observer = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }); }, { rootMargin: '-15% 0px -45% 0px' });
    items.forEach(item => { const el = document.getElementById(item.toLowerCase()); if (el) observer.observe(el); });
    return () => { window.removeEventListener('scroll', scroll); observer.disconnect(); };
  }, []);
  useEffect(() => { if (!open) return; const close = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus(); } }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, [open]);
  return <header className={`navbar ${scrolled || open ? 'solid' : ''}`}><a className="wordmark" href="#home" aria-label="Sarabjeet Singh home">SS<span>.</span></a><span className="nav-descriptor">CINEMATOGRAPHER & DIRECTOR</span><button id="menu-toggle" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button><nav id="main-navigation" aria-label="Main navigation" className={open ? 'open' : ''}>{items.map(item => <a key={item} href={`#${item.toLowerCase()}`} aria-current={active === item.toLowerCase() ? 'location' : undefined} onClick={() => setOpen(false)}>{item}</a>)}</nav></header>;
}
