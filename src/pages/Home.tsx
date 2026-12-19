import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Clock, Image as ImageIcon } from 'lucide-react';
import { Page } from '@/components/Page';
import { arrivalIcons } from '@/components/icons';
import { CallButton, DoctorCard, Heading, Img, MoreLink, ServiceCard } from '@/components/ui';
import { arrival, clinic, doctors, faqs, photos, treatments, visit } from '@/data/clinic';
import { FindUs } from './Contact';

function Hero() {
  return (
    <section className="bg-primary-50">
      <div className="container-site grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-20">
        <div>
          <span className="tag bg-white">Dental clinic in Burnassery, Kannur</span>
          <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.025em] text-primary-800 sm:text-5xl lg:text-[3.75rem]">
            Thoughtful dental care for a better smile
          </h1>
          <p className="mt-5 max-w-lg text-lg">
            Braces, implants, smile makeovers and root canal treatment, explained clearly before anything begins.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallButton />
            <Link to="/services" className="btn btn-outline">Our services</Link>
          </div>
        </div>
        <div className="relative">
          {/* Placeholder: swap for <Img eager photo={photos.building} ... /> or a new photo. */}
          <div className="flex aspect-[3/2] w-full flex-col items-center justify-center gap-3 rounded-[2rem] bg-primary-100 text-primary-700 shadow-lift">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white">
              <ImageIcon className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="text-sm font-medium">Photo to be added</span>
          </div>
          {/* Left on small screens, clear of the floating buttons. */}
          <p className="absolute -bottom-5 left-5 flex lg:left-auto lg:right-5 items-center gap-2.5 rounded-2xl bg-white px-5 py-3.5 font-semibold text-primary-900 shadow-lift">
            <Clock className="h-5 w-5 text-primary-500" aria-hidden="true" /> {clinic.hours}
          </p>
        </div>
      </div>
    </section>
  );
}

function ShortAbout() {
  return (
    <section className="container-site section grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Img
        photo={photos.reception}
        w={2160}
        h={2560}
        sizes="(min-width:1024px) 540px, 92vw"
        alt="Reception desk with the clinic's smile logo on the wall"
        className="photo aspect-[4/3] object-[50%_0%]"
      />
      <div>
        <span className="tag">About the clinic</span>
        <h2 className="h-section mt-4">A calm, modern place to look after your teeth</h2>
        <p className="mt-4">
          {clinic.name} is on Mill Road in Burnassery, Kannur. The building was designed to bring dental care and a soothing visit
          together, from the planted entrance to the quiet waiting area.
        </p>
        <p className="mt-3 mb-6">You can ask questions at every stage, and take time to decide what is right for you.</p>
        <MoreLink to="/about">More about the clinic</MoreLink>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section bg-primary-50">
      <div className="container-site">
        <Heading tag="What we do" title="Dental treatments" text="From straightening teeth to replacing them, here is where we can help." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => <ServiceCard key={t.id} id={t.id} name={t.name} text={t.short} />)}
        </div>
        <p className="mt-9 text-center"><Link to="/services" className="btn btn-outline">View all services</Link></p>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="container-site section">
      <Heading tag="Why choose us" title="Made easy from the moment you arrive" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {arrival.map((a) => {
          const Icon = arrivalIcons[a.icon];
          return (
            <article key={a.title} className="card p-7">
              <span className="icon-box"><Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
              <h3 className="h-card mt-5">{a.title}</h3>
              <p className="mt-2 text-[0.95rem]">{a.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function VisitSteps() {
  return (
    <section className="section bg-primary-700 text-white">
      <div className="container-site">
        <div className="text-center">
          <span className="tag bg-white/10 text-primary-100">Your first visit</span>
          <h2 className="h-section mt-4 text-white">How a visit works</h2>
        </div>
        <ol className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {visit.map((v, i) => (
            <li key={v.title} className="relative text-center">
              {i < visit.length - 1 && (
                <span aria-hidden="true" className="absolute left-[calc(50%+2.75rem)] top-7 hidden h-px w-[calc(100%-3.25rem)] bg-primary-300/60 lg:block" />
              )}
              <span aria-hidden="true" className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary-300 bg-primary-800 font-display text-xl font-semibold">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-[0.95rem] text-primary-100">{v.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GalleryPreview() {
  const shots = [
    { photo: photos.sign, alt: 'The clinic sign on Mill Road', w: 2975, h: 3400 },
    { photo: photos.entrance, alt: 'Entrance path with ramp and handrail', w: 3024, h: 3560 },
    { photo: photos.reception, alt: 'Reception desk', w: 2160, h: 2560 },
    { photo: photos.waiting, alt: 'Waiting area', w: 3024, h: 2700 },
  ];
  return (
    <section className="section bg-primary-50">
      <div className="container-site">
        <Heading tag="Gallery" title="Inside the clinic" link={<MoreLink to="/gallery">View full gallery</MoreLink>} />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {shots.map((s) => (
            <Img key={s.alt} photo={s.photo} w={s.w} h={s.h} alt={s.alt} sizes="(min-width:1024px) 260px, 46vw" className="aspect-square w-full rounded-3xl object-cover object-top shadow-card" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-site section">
      <Heading tag="FAQ" title="Common questions" />
      <div className="card mx-auto mt-10 max-w-3xl divide-y divide-primary-100">
        {faqs.map((f, i) => (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left font-semibold text-primary-900 hover:text-primary-600"
              >
                {f.q}
                <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-primary-500 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <p id={`faq-${i}`} hidden={open !== i} className="px-6 pb-6 text-[0.95rem]">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page title="Dentist in Kannur" description="Braces, implants and smile makeovers at Dr. Mayan's Aesthetic Dental Clinic, Mill Road, Burnassery, Kannur.">
      <Hero />
      <ShortAbout />
      <Services />
      <WhyUs />
      <VisitSteps />
      <section className="container-site section">
        <Heading tag="Meet the team" title="The dentists you will meet" link={<MoreLink to="/team">View the team</MoreLink>} />
        <div className="mt-8 grid gap-5 md:grid-cols-2">{doctors.map((d) => <DoctorCard key={d.name} doctor={d} />)}</div>
      </section>
      <GalleryPreview />
      <Faq />
      <FindUs />
    </Page>
  );
}
