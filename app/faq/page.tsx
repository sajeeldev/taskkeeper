import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Faq, { FaqJsonLd } from "@/components/Faq";
import Cta from "@/components/Cta";
import { faqGroups } from "@/content/faq";
import { faqPage as c } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub}>
        <div className="cta-row">
          {faqGroups.map((g) => (
            <a key={g.id} className="btn btn-ghost" href={`#${g.id}`}>
              {g.title.join(" ")}
            </a>
          ))}
        </div>
      </PageHero>
      {faqGroups.map((g, i) => (
        <Faq
          key={g.id}
          id={g.id}
          items={g.items}
          title={g.title}
          lead={g.lead}
          jsonLd={false}
          plain={i % 2 === 1}
          ask={i === 0}
        />
      ))}
      {/* One FAQPage for the whole page, built from the same groups as the accordions. */}
      <FaqJsonLd items={faqGroups.flatMap((g) => g.items)} />
      <Cta />
    </>
  );
}
