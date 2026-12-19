import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import { clinic } from '@/data/clinic';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { bookLink, CallButton } from './ui';

const nav = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/team', 'Our Team'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const item = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3.5 py-2 text-[0.95rem] font-semibold transition-colors ${
      isActive ? 'bg-primary-100 text-primary-800' : 'text-primary-700 hover:bg-primary-50'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-primary-100 bg-white">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Link to="/" aria-label={`${clinic.name}, home`}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {nav.map(([to, label]) => <NavLink key={to} to={to} end className={item}>{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden md:block"><CallButton label={clinic.phone.display} /></span>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-200 text-primary-800 lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full border-t border-primary-100 bg-white shadow-lift lg:hidden">
        <div className="container-site flex flex-col gap-1 py-4">
          {nav.map(([to, label]) => <NavLink key={to} to={to} end className={(s) => `${item(s)} py-3`}>{label}</NavLink>)}
          <CallButton className="btn-primary mt-3" />
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  const head = 'font-semibold text-white';
  return (
    <footer className="bg-primary-800 text-[0.95rem] text-primary-100">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_1fr_0.8fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-[32ch]">{clinic.tagline}. Braces, implants and everyday dental care in Burnassery, Kannur.</p>
        </div>
        <div>
          <p className={head}>Visit us</p>
          <p className="mt-3 flex gap-2.5">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
            <span>{clinic.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</span>
          </p>
          <p className="mt-2 flex items-center gap-2.5"><Clock className="h-4 w-4 text-primary-300" aria-hidden="true" />{clinic.hours}</p>
        </div>
        <div>
          <p className={head}>Contact</p>
          <a href={clinic.phone.href} className="mt-2 flex items-center gap-2.5 py-1 hover:text-white"><Phone className="h-4 w-4 text-primary-300" aria-hidden="true" />{clinic.phone.display}</a>
          <a href={bookLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 py-1 hover:text-white"><WhatsAppIcon className="h-4 w-4 text-primary-300" />{clinic.mobile.display}</a>
          <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline underline-offset-4 hover:text-white">Instagram</a>
        </div>
        <div>
          <p className={head}>Pages</p>
          <ul className="mt-2">{nav.slice(1).map(([to, label]) => <li key={to}><Link to={to} className="inline-block py-1 hover:text-white">{label}</Link></li>)}</ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-site pb-24 pt-5 text-sm text-primary-200 sm:pb-5 sm:pr-28">
          Website concept, not the clinic&rsquo;s official site. Details marked &ldquo;To confirm&rdquo; come from public sources.
        </p>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  const round = 'flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lift transition-colors';
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
      <a href={bookLink} target="_blank" rel="noopener noreferrer" aria-label="Message the clinic on WhatsApp" className={`${round} bg-[#128C4B] hover:bg-[#0f773f]`}><WhatsAppIcon className="h-7 w-7" /></a>
      <a href={clinic.phone.href} aria-label={`Call ${clinic.phone.display}`} className={`${round} bg-primary-700 hover:bg-primary-800`}><Phone className="h-6 w-6" aria-hidden="true" /></a>
    </div>
  );
}

/** Page shell. Inner pages pass `heading` for the pale title band. */
export function Page({ title, description, heading, intro, children }: {
  title: string; description: string; heading?: string; intro?: string; children: ReactNode;
}) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = `${title} | ${clinic.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <p className="bg-primary-800 px-4 py-1.5 text-center text-[0.8rem] text-primary-100">Concept demo, not the clinic&rsquo;s official website</p>
      <Header />
      <main id="main">
        {heading && (
          <div className="bg-primary-50">
            <div className="container-site py-12 sm:py-16">
              <h1 className="h-page max-w-2xl">{heading}</h1>
              {intro && <p className="mt-4 max-w-xl text-lg">{intro}</p>}
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
