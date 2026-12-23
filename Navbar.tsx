import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

type Props = { preview: 'mixed' | 'rtl' | 'ltr'; onPreview: (value: 'mixed' | 'rtl' | 'ltr') => void };
export default function Navbar({ preview, onPreview }: Props) {
  const [open, setOpen] = useState(false);
  const links = [{ label: 'Reference', href: '#modules' }, { label: 'Explorer', href: '#explorer' }, { label: 'Study guide', href: '#study' }];
  const close = () => setOpen(false);
  return <header className="topbar"><a className="brand" href="#top" aria-label="Rêzimana home"><span className="brand-mark">R</span><span>rêzimana<span className="brand-dot">.</span><small>KURDISH GRAMMAR REFERENCE</small></span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
    <div className="nav-actions"><label className="preview-control"><span>Script</span><select value={preview} onChange={e => onPreview(e.target.value as Props['preview'])} aria-label="Preview script direction"><option value="mixed">Mixed</option><option value="rtl">RTL</option><option value="ltr">LTR</option></select></label><a className="nav-cta" href="#explorer">Explore forms <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button></div>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}<a href="#newsletter" onClick={close}>Weekly notes</a></nav>}
  </header>;
}
