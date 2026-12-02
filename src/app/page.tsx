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
import { Admission } from "@/components/Admission";
import { Footer, MobileBar } from "@/components/Footer";
import { site } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  slogan: site.slogan,
  logo: `${site.url}/brand/og-logo.png`,
  address: { "@type": "PostalAddress", addressLocality: "Mirpur 13, Dhaka", addressCountry: "BD" },
  ...(site.phone ? { telephone: site.phone } : {}),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
