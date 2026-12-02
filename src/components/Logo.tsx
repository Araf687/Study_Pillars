/* eslint-disable @next/next/no-img-element */
/**
 * আসল লোগো: public/brand/logo-mark.png (ব্যাকগ্রাউন্ড ছাড়া মার্ক)
 * ওয়ার্ডমার্ক "STUDY" bold + "PILLARS" light — লোগো ফাইলের মতো।
 */
export function LogoMark({ className = "h-10 w-auto", animated = false }: { className?: string; animated?: boolean }) {
  return (
    <img
      src="/brand/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={330}
      height={400}
      className={`${className} ${animated ? "animate-float" : ""}`}
    />
  );
}

export function Logo({ light = false, slogan = false }: { light?: boolean; slogan?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-11 w-auto shrink-0" />
      <span className="leading-none">
        <span className={`block font-display text-[19px] tracking-tight ${light ? "text-white" : "text-navy-800"}`}>
          <span className="font-bold">STUDY</span> <span className="font-normal">PILLARS</span>
        </span>
        {slogan && (
          <span className={`mt-1 block font-display text-[11px] ${light ? "text-white/70" : "text-muted"}`}>
            Building Strong Foundations.
          </span>
        )}
      </span>
    </span>
  );
}
