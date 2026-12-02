import { ldJson } from "@/lib/seo";

/** Google-এর জন্য structured data (schema.org) */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}
