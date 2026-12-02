import { notFound } from "next/navigation";
import { categories, getAllPosts, getPostById } from "@/lib/posts";
import { PostForm } from "@/components/admin/PostForm";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();
  const used = (await getAllPosts()).map((p) => p.category);
  return <PostForm key={post.id} post={post} categories={[...new Set([...categories, ...used])]} />;
}
