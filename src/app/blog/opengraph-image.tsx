import { brandCard, ogSize } from "@/lib/og";

export const alt = "Study Pillars Blog — HSC ICT & English tips";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return brandCard({
    eyebrow: "Study Pillars Blog",
    title: "Learn beyond the book",
    subtitle: "HSC ICT & English tips, real-world examples, exam prep",
  });
}
