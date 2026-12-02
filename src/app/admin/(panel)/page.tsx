import { FileText, Eye, PencilLine } from "lucide-react";
import { getAllPosts, bn } from "@/lib/posts";
import { PostTable } from "@/components/admin/PostTable";

export default async function AdminHome() {
  const posts = await getAllPosts();
  const published = posts.filter((p) => p.status === "published").length;

  const stats = [
    { label: "মোট পোস্ট", value: posts.length, icon: FileText, tone: "bg-brand-blue-soft text-brand-blue-deep" },
    { label: "প্রকাশিত", value: published, icon: Eye, tone: "bg-brand-green-soft text-brand-green" },
    { label: "ড্রাফট", value: posts.length - published, icon: PencilLine, tone: "bg-brand-amber-soft text-[#9a6a12]" },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-navy-800">ব্লগ পোস্টসমূহ</h1>
      <p className="mt-1 text-muted">লিখুন, এডিট করুন, প্রকাশ করুন।</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className={`grid h-12 w-12 place-items-center rounded-xl ${s.tone}`}>
              <s.icon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-sm text-muted">{s.label}</span>
              <span className="text-2xl font-bold text-navy-800">{bn(s.value)}</span>
            </span>
          </div>
        ))}
      </div>

      <PostTable
        posts={posts.map(({ content: _c, ...p }) => p)}
      />
    </main>
  );
}
