import ContactCta from "../components/ContactCta";
import PageShell from "../components/PageShell";
import Gallery, { Ideas } from "../components/Gallery";

export default function ProjectsPage() {
  return (
    <PageShell eyebrow="Project portfolio" title="Homes in Noida & Delhi NCR"
      intro="Explore the living rooms, bedrooms and kitchens in our portfolio. Open a photo to see the details.">
      <section className="section folio" aria-label="Project photographs">
        <div className="container"><Gallery /></div>
      </section>
      <Ideas />
      <ContactCta title="Have a space in mind?" copy="Share your floor plan, location and favourite designs with us." />
    </PageShell>
  );
}
