import { Page } from '@/components/Page';
import { CallToAction, Img } from '@/components/ui';
import { photos } from '@/data/clinic';

const shots = [
  { photo: photos.building, at: 'object-right', w: 2700, h: 1800, caption: 'The clinic on Mill Road', alt: 'White clinic building with the smile logo beside the entrance' },
  { photo: photos.entrance, at: '', w: 3024, h: 3560, caption: 'Entrance and ramp', alt: 'Entrance path at night with a ramp and the lit reception' },
  { photo: photos.reception, at: 'object-top', w: 2160, h: 2560, caption: 'Reception', alt: 'Reception desk with the smile logo on the wall' },
  { photo: photos.waiting, at: '', w: 3024, h: 2700, caption: 'Waiting area', alt: 'Waiting area with cushioned seats and soft light' },
  { photo: photos.sign, at: 'object-top', w: 2975, h: 3400, caption: 'The sign at the gate', alt: 'Street sign with the smile logo against a blue sky' },
  { photo: photos.doorway, at: '', w: 2040, h: 1760, caption: 'The front door', alt: 'Glass front door framed by a deep entrance' },
];

export default function Gallery() {
  return (
    <Page
      title="Gallery"
      description="A look around Dr. Mayan's Aesthetic Dental Clinic on Mill Road, Kannur."
      heading="A look around the clinic"
      intro="See where you are going before your first visit."
    >
      <section className="container-site section grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {shots.map((s, i) => (
          <figure key={s.caption}>
            <Img eager={i < 3} photo={s.photo} w={s.w} h={s.h} alt={s.alt} sizes="(min-width:1024px) 350px, (min-width:640px) 46vw, 92vw" className={`aspect-[4/3] w-full rounded-3xl object-cover shadow-card ${s.at}`} />
            <figcaption className="mt-3 font-semibold text-primary-900">{s.caption}</figcaption>
          </figure>
        ))}
      </section>
      <CallToAction title="Come and see for yourself" text="Call ahead, and ask for a time that suits you." />
    </Page>
  );
}
