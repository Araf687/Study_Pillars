"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { loginAction } from "@/app/admin/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(loginAction, null);
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="mt-8 space-y-4">
      <label className="block">
        <span className="text-sm font-semibold text-navy-800">পাসওয়ার্ড</span>
        <span className="relative mt-1.5 block">
          <input
            name="password"
            type={show ? "text" : "password"}
            required
            autoFocus
            autoComplete="current-password"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 pr-12 text-navy-800 outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted hover:text-navy-800"
            aria-label={show ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </span>
      </label>
      {error && <p role="alert" className="text-sm font-medium text-brand-red">{error}</p>}
      <button
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-800 py-3 font-bold text-white transition hover:bg-navy-700 disabled:opacity-60"
      >
        {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <LogIn className="h-5 w-5" />}
        লগইন
      </button>
    </form>
  );
}
