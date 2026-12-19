import { useState, type FormEvent } from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { Page } from '@/components/Page';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { CallButton, waLink } from '@/components/ui';
import { clinic, treatments } from '@/data/clinic';

const address = clinic.addressLines.join(', ');

/** Address panel and map, used on Home and Contact. */
export function FindUs() {
  return (
    <section className="container-site pb-16 sm:pb-20">
      <div className="grid overflow-hidden rounded-[2rem] shadow-card lg:grid-cols-2">
        <div className="bg-primary-700 p-8 text-white sm:p-10">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Visit the clinic</h2>
          <ul className="mt-6 space-y-4 text-primary-100">
            <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary-300" aria-hidden="true" />{address}</li>
            <li className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary-300" aria-hidden="true" />
              <span>
                <a href={clinic.phone.href} className="font-semibold text-white hover:underline">{clinic.phone.display}</a>
                <span className="mx-2">or</span>
                <a href={clinic.mobile.href} className="font-semibold text-white hover:underline">{clinic.mobile.display}</a>
              </span>
            </li>
            <li className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-primary-300" aria-hidden="true" />{clinic.hours}</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={clinic.directions} target="_blank" rel="noopener noreferrer" className="btn btn-white"><Navigation className="h-4 w-4" aria-hidden="true" /> Get directions</a>
            <CallButton className="btn-ghost" label="Call to book" />
          </div>
        </div>
        <iframe title="Map showing the clinic on Mill Road, Kannur" src={clinic.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[20rem] w-full border-0 bg-primary-100" />
      </div>
    </section>
  );
}

function RequestForm() {
  const [name, setName] = useState('');
  const [need, setNeed] = useState('');
  const [when, setWhen] = useState('');
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(true);
      document.getElementById('name')?.focus();
      return;
    }
    const lines = [`Hello, my name is ${name.trim()}.`, need ? `I would like to ask about: ${need}.` : 'I would like to book an appointment.'];
    if (when.trim()) lines.push(`A good time for me: ${when.trim()}.`);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  };
  const label = 'mb-1.5 block text-[0.95rem] font-semibold text-primary-900';

  return (
    <form onSubmit={submit} noValidate className="card mx-auto max-w-3xl p-6 sm:p-10">
      <h2 className="h-section text-center">Ask for an appointment</h2>
      <p className="mx-auto mt-3 max-w-md text-center">Fill this in and we will prepare a WhatsApp message for you to check and send.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" className="field" autoComplete="name" value={name} aria-invalid={error} aria-describedby={error ? 'name-error' : undefined}
            onChange={(e) => { setName(e.target.value); setError(false); }} />
          {error && <p id="name-error" className="mt-1.5 text-sm font-medium text-[#A3301F]">Please add your name.</p>}
        </div>
        <div>
          <label htmlFor="need" className={label}>What do you need help with?</label>
          <select id="need" className="field" value={need} onChange={(e) => setNeed(e.target.value)}>
            <option value="">I am not sure yet</option>
            <option>Tooth pain</option>
            <option>A check-up</option>
            {treatments.map((t) => <option key={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="when" className={label}>When are you free? <span className="font-normal">(optional)</span></label>
          <input id="when" className="field" placeholder="For example, weekday evenings" value={when} onChange={(e) => setWhen(e.target.value)} />
        </div>
      </div>
      <div className="mt-7 text-center">
        <button type="submit" className="btn btn-primary w-full sm:w-auto"><WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /> Continue in WhatsApp</button>
        <p className="mt-4 text-sm">Nothing is sent until you press send in WhatsApp. This website stores nothing.</p>
      </div>
    </form>
  );
}

export default function Contact() {
  const cards = [
    { icon: Phone, title: 'Phone', text: clinic.phone.display, note: 'Tap to call the clinic', href: clinic.phone.href },
    { icon: MapPin, title: 'Address', text: address, note: 'Tap for directions', href: clinic.directions },
    { icon: Clock, title: 'Hours', text: clinic.hours, note: 'Opening time and weekly holiday to be confirmed' },
  ];
  return (
    <Page
      title="Contact"
      description="Call, message or visit Dr. Mayan's Aesthetic Dental Clinic on Mill Road, Burnassery, Kannur."
      heading="Call, message or drop by"
      intro="If you are in pain, please call. For everything else, a message is fine."
    >
      <section className="container-site section">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => {
            const body = (
              <>
                <span className="icon-box mx-auto"><c.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
                <h2 className="h-card mt-4">{c.title}</h2>
                <p className="mt-1 font-medium text-primary-700">{c.text}</p>
                <p className="mt-1 text-sm">{c.note}</p>
              </>
            );
            return c.href ? (
              <a key={c.title} href={c.href} className="card p-7 text-center transition-colors hover:border-primary-300" {...(c.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{body}</a>
            ) : (
              <div key={c.title} className="card p-7 text-center">{body}</div>
            );
          })}
        </div>
        <div className="mt-12"><RequestForm /></div>
      </section>
      <FindUs />
    </Page>
  );
}
