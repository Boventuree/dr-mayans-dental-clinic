import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, UserRound } from 'lucide-react';
import { clinic, type Doctor, type IconName } from '@/data/clinic';
import { TreatmentIcon } from './icons';
import { WhatsAppIcon } from './WhatsAppIcon';

type Photo = { src: string; srcSet: string };

export function Img({ photo, alt, sizes, className = '', eager = false, w, h }: {
  photo: Photo; alt: string; sizes: string; className?: string; eager?: boolean; w: number; h: number;
}) {
  return (
    <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} alt={alt} width={w} height={h}
      loading={eager ? 'eager' : 'lazy'} decoding="sync" className={className} />
  );
}

export function ToConfirm() {
  return <span className="confirm">To confirm</span>;
}

export const waLink = (text: string) => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;
export const bookLink = waLink('Hello, I would like to book an appointment.');

export function CallButton({ className = 'btn-primary', label = `Call ${clinic.phone.display}` }: { className?: string; label?: string }) {
  return (
    <a href={clinic.phone.href} className={`btn ${className}`}>
      <Phone className="h-4 w-4" aria-hidden="true" /> {label}
    </a>
  );
}

export function WhatsAppButton({ className = 'btn-outline' }: { className?: string }) {
  return (
    <a href={bookLink} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /> WhatsApp
    </a>
  );
}

export function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="link">
      {children} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

/** Section heading: centred by default, or left-aligned with a link on the right. */
export function Heading({ tag, title, text, link }: { tag: string; title: string; text?: string; link?: ReactNode }) {
  if (link)
    return (
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="tag">{tag}</span>
          <h2 className="h-section mt-4">{title}</h2>
        </div>
        {link}
      </div>
    );
  return (
    <div className="mx-auto max-w-xl text-center">
      <span className="tag">{tag}</span>
      <h2 className="h-section mt-4">{title}</h2>
      {text && <p className="mt-3">{text}</p>}
    </div>
  );
}

export function ServiceCard({ id, name, text, confirm = false, children }: {
  id: IconName; name: string; text: string; confirm?: boolean; children?: ReactNode;
}) {
  return (
    <article id={id} className="card flex flex-col p-7">
      <div className="flex items-start justify-between">
        <span className="icon-box"><TreatmentIcon name={id} /></span>
        {confirm && <ToConfirm />}
      </div>
      <h3 className="h-card mt-5">{name}</h3>
      <p className="mt-2 flex-1 text-[0.95rem]">{text}</p>
      {children}
    </article>
  );
}

export function DoctorCard({ doctor, full = false }: { doctor: Doctor; full?: boolean }) {
  return (
    <article className="card overflow-hidden">
      <div className="flex aspect-[16/9] flex-col items-center justify-center gap-3 bg-primary-100 text-primary-700">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white">
          <UserRound className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="text-sm font-medium">Photo to be added</span>
      </div>
      <div className="p-7">
        <h3 className="h-card">{doctor.name}</h3>
        <p className="mt-1 text-[0.95rem]">{doctor.role} <span className="ml-1"><ToConfirm /></span></p>
        {full && (
          <ul className="mt-5 divide-y divide-primary-100 border-t border-primary-100">
            {doctor.facts.map((f) => (
              <li key={f.text} className="flex items-center justify-between gap-4 py-3 text-[0.95rem]">
                <span>{f.text}</span>
                {f.confirm && <ToConfirm />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/** Closing call to action shared by the inner pages. */
export function CallToAction({ title, text }: { title: string; text: string }) {
  return (
    <section className="container-site pb-16 sm:pb-20">
      <div className="rounded-[2rem] bg-primary-700 px-6 py-12 text-center text-white sm:px-12">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-md text-primary-100">{text}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <CallButton className="btn-white" />
          <WhatsAppButton className="btn-ghost" />
        </div>
      </div>
    </section>
  );
}
