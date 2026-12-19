import { Armchair, DoorOpen, Accessibility } from 'lucide-react';
import { Page } from '@/components/Page';
import { CallToAction, Img, MoreLink } from '@/components/ui';
import { clinic, photos } from '@/data/clinic';

const details = [
  { icon: DoorOpen, title: 'A clear way in', text: 'The front is glass, so you can see the reception before you open the door.' },
  { icon: Accessibility, title: 'Step-free access', text: 'A ramp with a handrail runs alongside the entrance path.' },
  { icon: Armchair, title: 'Room to relax', text: 'The waiting area has cushioned seats, soft ceiling light and an aquarium.' },
];

export default function About() {
  return (
    <Page
      title="About the clinic"
      description="About Dr. Mayan's Aesthetic Dental Clinic in Burnassery, Kannur."
      heading="A dental clinic designed around comfort"
      intro="Good light, a quiet waiting area and a team you can talk to."
    >
      <section className="container-site section grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="h-section">Welcome to Dr. Mayan&rsquo;s</h2>
          <p className="mt-5">
            {clinic.name} is on Mill Road in Burnassery, opposite DSC Records. The building was designed by Spaceart to bring dental care
            and a soothing visit together.
          </p>
          <p className="mb-7 mt-4">
            The clinic offers braces, clear aligners, implants, smile makeovers, root canal treatment and gum care. If you are not sure
            what you need, start with a conversation.
          </p>
          <MoreLink to="/services">See our services</MoreLink>
        </div>
        <Img eager photo={photos.entrance} w={3024} h={3560} sizes="(min-width:1024px) 540px, 92vw" alt="The planted entrance path leading to the reception" className="photo aspect-[4/3] object-[50%_45%]" />
      </section>

      <section className="section bg-primary-50">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Img photo={photos.waiting} w={3024} h={2700} sizes="(min-width:1024px) 540px, 92vw" alt="Waiting area with cushioned seats and soft light" className="photo aspect-[4/3]" />
          <div>
            <span className="tag bg-white">Comfort</span>
            <h2 className="h-section mt-4">Small details that make a visit easier</h2>
            <ul className="mt-7 space-y-6">
              {details.map((d) => (
                <li key={d.title} className="flex gap-4">
                  <span className="icon-box bg-white"><d.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
                  <div>
                    <h3 className="h-card">{d.title}</h3>
                    <p className="mt-1 text-[0.95rem]">{d.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="pt-16 sm:pt-20">
        <CallToAction title="Ready when you are" text="Call or send a message, and ask for a time that suits you." />
      </div>
    </Page>
  );
}
