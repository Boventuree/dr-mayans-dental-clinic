import { Page } from '@/components/Page';
import { CallToAction, Heading, ServiceCard } from '@/components/ui';
import { everyday, treatments } from '@/data/clinic';

export default function Services() {
  return (
    <Page
      title="Services"
      description="Braces, clear aligners, dental implants, smile makeovers, root canal treatment and gum care in Kannur."
      heading="Dental care, explained simply"
      intro="What each treatment does, and what to expect if you need it."
    >
      <section className="container-site section">
        <div className="grid gap-5 md:grid-cols-2">
          {treatments.map((t) => (
            <ServiceCard key={t.id} id={t.id} name={t.name} text={t.about}>
              <p className="mt-5 border-t border-primary-100 pt-4 text-[0.95rem]">
                <strong className="font-semibold text-primary-900">What to expect: </strong>
                {t.expect}
              </p>
            </ServiceCard>
          ))}
        </div>
      </section>
      <section className="section bg-primary-50">
        <div className="container-site">
          <Heading tag="Everyday dentistry" title="General dental care" text="A suggested list, for the clinic to confirm." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {everyday.map((e) => <ServiceCard key={e.id} id={e.id} name={e.name} text={e.short} confirm />)}
          </div>
        </div>
      </section>
      <div className="pt-16 sm:pt-20">
        <CallToAction title="Not sure which treatment you need?" text="Describe what is bothering you, and the clinic can suggest where to start." />
      </div>
    </Page>
  );
}
