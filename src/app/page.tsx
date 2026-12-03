import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problems } from "@/components/Problems";
import { RealityTabs } from "@/components/RealityTabs";
import { Courses } from "@/components/Courses";
import { Method } from "@/components/Method";
import { Features } from "@/components/Features";
import { Teachers } from "@/components/Teachers";
import { Parents, FreeResources } from "@/components/Parents";
import { FAQ } from "@/components/FAQ";
import { faqs } from "@/config/faqs";
import { JsonLd } from "@/components/JsonLd";
import { absUrl, orgId, organizationLd, siteUrl, websiteId } from "@/lib/seo";
import { Admission } from "@/components/Admission";
import { Footer, MobileBar } from "@/components/Footer";
import { site } from "@/config/site";

const homeLd = {
  "@graph": [
    organizationLd(),
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: site.name,
      alternateName: "স্টাডি পিলার্স",
      inLanguage: "en",
      publisher: { "@id": orgId },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/blog?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
    ...[
      {
        name: "HSC ICT (Information and Communication Technology)",
        description: "All six HSC ICT chapters—including networking, number systems, logic gates, HTML, C programming, and databases—with real-world examples from industry engineers.",
      },
      {
        name: "HSC English (Papers 1 & 2)",
        description: "Step-by-step English lessons in grammar, vocabulary, reading, and writing. Understand the rules instead of memorizing.",
      },
    ].map((c) => ({
      "@type": "Course",
      name: c.name,
      description: c.description,
      inLanguage: "en",
      educationalLevel: "HSC (Higher Secondary)",
      provider: { "@id": orgId },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Onsite", location: `${site.addressShort}` },
    })),
    {
      "@type": "FAQPage",
      // placeholder ("[...]") থাকা উত্তর বাদ — তথ্য পূরণ হলে নিজে থেকেই যোগ হবে
      mainEntity: faqs
        .filter((f) => !f.a.includes("["))
        .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    ...site.mentors
      .filter((m) => m.name)
      .map((m) => ({
        "@type": "Person",
        name: m.name,
        ...(m.role ? { jobTitle: m.role } : {}),
        ...(m.photo ? { image: absUrl(m.photo) } : {}),
        knowsAbout: m.subject === "ICT" ? "HSC ICT" : "HSC English",
        worksFor: { "@id": orgId },
      })),
  ],
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Problems />
        <RealityTabs />
        <Courses />
        <Features />
        <Method />
        <Teachers />
        <Parents />
        <FreeResources />
        <FAQ />
        <Admission />
      </main>
      <Footer />
      <MobileBar />
      <JsonLd data={homeLd} />
    </>
  );
}
