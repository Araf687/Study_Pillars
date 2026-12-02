import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problems } from "@/components/Problems";
import { RealityTabs } from "@/components/RealityTabs";
import { Courses } from "@/components/Courses";
import { Method } from "@/components/Method";
import { Features } from "@/components/Features";
import { Teachers } from "@/components/Teachers";
import { Parents, FreeResources } from "@/components/Parents";
import { FAQ, faqs } from "@/components/FAQ";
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
      inLanguage: "bn-BD",
      publisher: { "@id": orgId },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/blog?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
    ...[
      {
        name: "HSC ICT (তথ্য ও যোগাযোগ প্রযুক্তি)",
        description: "HSC ICT-র ৬টি অধ্যায় — নেটওয়ার্কিং, সংখ্যা পদ্ধতি ও লজিক গেট, HTML, C প্রোগ্রামিং, ডেটাবেজ — ইন্ডাস্ট্রির ইঞ্জিনিয়ারদের কাছে বাস্তব উদাহরণ দিয়ে।",
      },
      {
        name: "HSC English (১ম ও ২য় পত্র)",
        description: "বেসিক থেকে Grammar, Vocabulary, Reading ও Writing — মুখস্থ নয়, নিয়ম বুঝে ধাপে ধাপে।",
      },
    ].map((c) => ({
      "@type": "Course",
      name: c.name,
      description: c.description,
      inLanguage: "bn",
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
