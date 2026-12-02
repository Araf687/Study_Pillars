import { brandCard, ogSize } from "@/lib/og";

export const alt = "Study Pillars — HSC English & ICT Coaching, Mirpur 13, Dhaka";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return brandCard({
    eyebrow: "HSC 2026–27 · Admission Open",
    title: "HSC English & ICT Coaching",
    subtitle: "Mirpur 13, Dhaka · Learn from industry engineers",
  });
}
