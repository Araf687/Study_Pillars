"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, endSession, isAdmin, startSession } from "@/lib/auth";
import { createPost, deletePost, updatePost, type PostInput } from "@/lib/posts";

export async function loginAction(_prev: string | null, form: FormData): Promise<string | null> {
  const password = String(form.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // অনুমান করে চেষ্টা ধীর করতে
    return "পাসওয়ার্ড সঠিক নয়।";
  }
  await startSession();
  redirect("/admin");
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login");
}

async function guard() {
  if (!(await isAdmin())) throw new Error("লগইন করা নেই।");
}

export type SaveResult = { ok: true; id: string; slug: string } | { ok: false; error: string };

export async function savePostAction(id: string | null, input: PostInput): Promise<SaveResult> {
  await guard();
  if (!input.title?.trim()) return { ok: false, error: "শিরোনাম লিখুন।" };
  const post = id ? await updatePost(id, input) : await createPost(input);
  if (!post) return { ok: false, error: "পোস্টটি পাওয়া যায়নি।" };
  revalidatePath("/blog", "layout");
  revalidatePath("/admin", "layout");
  return { ok: true, id: post.id, slug: post.slug };
}

export async function deletePostAction(id: string) {
  await guard();
  await deletePost(id);
  revalidatePath("/blog", "layout");
  revalidatePath("/admin", "layout");
}
