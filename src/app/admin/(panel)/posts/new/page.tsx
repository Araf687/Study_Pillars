import { categories } from "@/lib/posts";
import { PostForm } from "@/components/admin/PostForm";

export default function NewPostPage() {
  return <PostForm post={null} categories={categories} />;
}
