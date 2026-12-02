/** Contact page (/contact): intro and contact form. */
import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, infoHead } from "@/components/shared/InfoPage";
import { LeadForm } from "@/components/shared/LeadForm";
import { contactPage as c } from "@/data/pages/info";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: infoHead(c),
  component: () => (
    <InfoPage title={c.title}>
      <p className="mb-8">{c.intro}</p>
      <div className="rounded-[var(--radius-card)] bg-yellow p-6 text-navy">
        <LeadForm kind="contact" submitLabel={c.submit} consent={c.consent} success={<p>{c.success}</p>} fields={c.fields} />
      </div>
    </InfoPage>
  ),
});
