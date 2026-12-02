"use client";

/** কোর্স কার্ড থেকে ক্লিক করলে ফর্মে বিষয়টি আগে থেকেই সিলেক্ট হয়ে যায় */
export function SubjectLink({
  subject,
  className,
  children,
}: {
  subject: "ICT" | "English" | "দুটোই";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#admission"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("sp:subject", { detail: subject }))}
    >
      {children}
    </a>
  );
}
