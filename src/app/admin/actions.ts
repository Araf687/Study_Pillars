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

function writeError(e: unknown) {
  const code = (e as NodeJS.ErrnoException)?.code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM")
    return "এই সার্ভারে ফাইল সেভ করা যায় না (যেমন Vercel)। পোস্ট সেভ করতে ডাটাবেস লাগবে।";
  console.error(e);
  return "সেভ করা যায়নি, আবার চেষ্টা করুন।";
}

export type SaveResult = { ok: true; id: string; slug: string } | { ok: false; error: string };

export async function savePostAction(id: string | null, input: PostInput): Promise<SaveResult> {
  await guard();
  if (!input.title?.trim()) return { ok: false, error: "শিরোনাম লিখুন।" };
  let post;
  try {
    post = id ? await updatePost(id, input) : await createPost(input);
  } catch (e) {
    return { ok: false, error: writeError(e) };
  }
  if (!post) return { ok: false, error: "পোস্টটি পাওয়া যায়নি।" };
  revalidatePath("/blog", "layout");
  revalidatePath("/admin", "layout");
  return { ok: true, id: post.id, slug: post.slug };
}

export async function deletePostAction(id: string) {
  await guard();
  try {
    await deletePost(id);
  } catch (e) {
    return { ok: false as const, error: writeError(e) };
  }
  revalidatePath("/blog", "layout");
  revalidatePath("/admin", "layout");
  return { ok: true as const };
}
