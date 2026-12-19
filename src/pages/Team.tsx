import { Page } from '@/components/Page';
import { CallToAction, DoctorCard } from '@/components/ui';
import { doctors } from '@/data/clinic';

export default function Team() {
  return (
    <Page
      title="Our team"
      description="Meet the dentists at Dr. Mayan's Aesthetic Dental Clinic, Kannur."
      heading="Meet the dentists"
      intro="These details come from public posts and certificates, and are waiting for the clinic's approval."
    >
      <section className="container-site section grid items-start gap-6 md:grid-cols-2">
        {doctors.map((d) => <DoctorCard key={d.name} doctor={d} full />)}
      </section>
      <CallToAction title="Have a question for a dentist?" text="Call the clinic, or send a message and ask." />
    </Page>
  );
}
