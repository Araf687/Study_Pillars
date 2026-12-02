"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { EditorContent, Node, mergeAttributes, useEditor, useEditorState, type Editor as TEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { Placeholder } from "@tiptap/extension-placeholder";
import {
  AlignCenter, AlignLeft, AlignRight, Bold, Code2, Heading2, Heading3, Highlighter, ImagePlus, Italic, Link2, List, ListOrdered,
  Minus, Pilcrow, Quote, Redo2, Strikethrough, Underline, Undo2, Video, X,
} from "lucide-react";
import { toImageUrl, toVideoEmbed } from "@/lib/media";

/* ── ভিডিও (Google Drive / YouTube) ব্লক ── */
const VideoEmbed = Node.create({
  name: "videoEmbed",
  group: "block",
  atom: true,
  draggable: true,
  addAttributes() {
    return { src: { default: null } };
  },
  parseHTML() {
    return [{ tag: "div[data-video-embed]", getAttrs: (el) => ({ src: (el as HTMLElement).querySelector("iframe")?.getAttribute("src") }) }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      { "data-video-embed": "" },
      ["iframe", mergeAttributes({ src: HTMLAttributes.src, allow: "autoplay; fullscreen; picture-in-picture", allowfullscreen: "true", loading: "lazy", title: "ভিডিও" })],
    ];
  },
});

type Dialog = null | "image" | "video" | "link";

export function Editor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const [dialog, setDialog] = useState<Dialog>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" } },
      }),
      Image.configure({ HTMLAttributes: { loading: "lazy" } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight,
      Placeholder.configure({ placeholder: "এখানে লেখা শুরু করুন… ( শিরোনামের জন্য টুলবারের H2/H3 ব্যবহার করুন )" }),
      VideoEmbed,
    ],
    content: value,
    editorProps: { attributes: { class: "prose-blog min-h-[460px] px-6 py-8 sm:px-10 outline-none" } },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  const words = useEditorState({
    editor,
    selector: ({ editor }) => (editor ? editor.getText().split(/\s+/).filter(Boolean).length : 0),
  });

  if (!editor) return <div className="h-[540px] animate-pulse rounded-2xl border border-line bg-white" />;

  return (
    <div className="rounded-2xl border border-line bg-white">
      <Toolbar editor={editor} open={setDialog} />
      <EditorContent editor={editor} />
      <div className="flex items-center justify-between border-t border-line px-4 py-2 text-xs text-muted">
        <span>{(words ?? 0).toLocaleString("bn-BD")} শব্দ</span>
        <span>টিপস: লেখা সিলেক্ট করে Ctrl+B / Ctrl+I / Ctrl+U</span>
      </div>

      {dialog === "image" && (
        <MediaDialog
          kind="image"
          onClose={() => setDialog(null)}
          onInsert={(src, alt) => editor.chain().focus().insertContent([{ type: "image", attrs: { src, alt } }, { type: "paragraph" }]).run()}
        />
      )}
      {dialog === "video" && (
        <MediaDialog kind="video" onClose={() => setDialog(null)} onInsert={(src) => editor.chain().focus().insertContent([{ type: "videoEmbed", attrs: { src } }, { type: "paragraph" }]).run()} />
      )}
      {dialog === "link" && (
        <LinkDialog
          initial={editor.getAttributes("link").href ?? ""}
          onClose={() => setDialog(null)}
          onApply={(href) =>
            href
              ? editor.chain().focus().extendMarkRange("link").setLink({ href }).run()
              : editor.chain().focus().extendMarkRange("link").unsetLink().run()
          }
        />
      )}
    </div>
  );
}

/* ── টুলবার ── */
function Toolbar({ editor, open }: { editor: TEditor; open: (d: Dialog) => void }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      p: e.isActive("paragraph"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      mark: e.isActive("highlight"),
      link: e.isActive("link"),
      ul: e.isActive("bulletList"),
      ol: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      code: e.isActive("codeBlock"),
      left: e.isActive({ textAlign: "left" }),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      undo: e.can().undo(),
      redo: e.can().redo(),
    }),
  });
  const c = () => editor.chain().focus();

  return (
    <div className="sticky top-16 z-20 flex flex-wrap items-center gap-0.5 rounded-t-2xl border-b border-line bg-white/95 p-2 backdrop-blur" role="toolbar" aria-label="লেখার টুলবার">
      <Btn label="আগের অবস্থায় (Ctrl+Z)" disabled={!s.undo} onClick={() => c().undo().run()}><Undo2 /></Btn>
      <Btn label="আবার করুন" disabled={!s.redo} onClick={() => c().redo().run()}><Redo2 /></Btn>
      <Sep />
      <Btn label="সাধারণ লেখা" active={s.p} onClick={() => c().setParagraph().run()}><Pilcrow /></Btn>
      <Btn label="বড় শিরোনাম (H2)" active={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}><Heading2 /></Btn>
      <Btn label="ছোট শিরোনাম (H3)" active={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}><Heading3 /></Btn>
      <Sep />
      <Btn label="বোল্ড (Ctrl+B)" active={s.bold} onClick={() => c().toggleBold().run()}><Bold /></Btn>
      <Btn label="ইটালিক (Ctrl+I)" active={s.italic} onClick={() => c().toggleItalic().run()}><Italic /></Btn>
      <Btn label="আন্ডারলাইন (Ctrl+U)" active={s.underline} onClick={() => c().toggleUnderline().run()}><Underline /></Btn>
      <Btn label="কেটে দিন" active={s.strike} onClick={() => c().toggleStrike().run()}><Strikethrough /></Btn>
      <Btn label="হাইলাইট" active={s.mark} onClick={() => c().toggleHighlight().run()}><Highlighter /></Btn>
      <Btn label="লিংক" active={s.link} onClick={() => open("link")}><Link2 /></Btn>
      <Sep />
      <Btn label="বুলেট তালিকা" active={s.ul} onClick={() => c().toggleBulletList().run()}><List /></Btn>
      <Btn label="নম্বর তালিকা" active={s.ol} onClick={() => c().toggleOrderedList().run()}><ListOrdered /></Btn>
      <Btn label="উদ্ধৃতি" active={s.quote} onClick={() => c().toggleBlockquote().run()}><Quote /></Btn>
      <Btn label="কোড ব্লক" active={s.code} onClick={() => c().toggleCodeBlock().run()}><Code2 /></Btn>
      <Btn label="বিভাজক রেখা" onClick={() => c().setHorizontalRule().run()}><Minus /></Btn>
      <Sep />
      <Btn label="বামে" active={s.left} onClick={() => c().setTextAlign("left").run()}><AlignLeft /></Btn>
      <Btn label="মাঝে" active={s.center} onClick={() => c().setTextAlign("center").run()}><AlignCenter /></Btn>
      <Btn label="ডানে" active={s.right} onClick={() => c().setTextAlign("right").run()}><AlignRight /></Btn>
      <Sep />
      <button type="button" onClick={() => open("image")} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-brand-blue-deep hover:bg-brand-blue-soft">
        <ImagePlus className="h-4 w-4" /> ছবি
      </button>
      <button type="button" onClick={() => open("video")} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-brand-red hover:bg-brand-red/10">
        <Video className="h-4 w-4" /> ভিডিও
      </button>
    </div>
  );
}

function Btn({ children, label, active, disabled, onClick }: { children: React.ReactNode; label: string; active?: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`grid h-8 w-8 place-items-center rounded-lg transition [&>svg]:h-4 [&>svg]:w-4 disabled:opacity-30 ${
        active ? "bg-navy-800 text-white" : "text-navy-800/75 hover:bg-navy-800/5 hover:text-navy-800"
      }`}
    >
      {children}
    </button>
  );
}

const Sep = () => <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />;

/* ── মডাল ── */
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-navy-950/50 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className="animate-reveal w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-navy-800">{title}</h2>
          <button type="button" onClick={onClose} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface" aria-label="বন্ধ করুন"><X className="h-4 w-4" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

const inputCls = "mt-1.5 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10";

function MediaDialog({ kind, onClose, onInsert }: { kind: "image" | "video"; onClose: () => void; onInsert: (src: string, alt?: string) => void }) {
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [imgOk, setImgOk] = useState<boolean | null>(null);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);

  const src = kind === "image" ? toImageUrl(url) : toVideoEmbed(url);
  const valid = kind === "image" ? Boolean(src) && imgOk !== false : Boolean(src);

  return (
    <Modal title={kind === "image" ? "ছবি যোগ করুন" : "ভিডিও যোগ করুন"} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!src || !valid) return;
          onInsert(src, alt.trim());
          onClose();
        }}
      >
        <label className="mt-5 block">
          <span className="text-sm font-semibold text-navy-800">{kind === "image" ? "Google Drive ছবির লিংক (বা যেকোনো ছবির URL)" : "Google Drive বা YouTube ভিডিওর লিংক"}</span>
          <input ref={ref} value={url} onChange={(e) => { setUrl(e.target.value); setImgOk(null); }} placeholder="https://drive.google.com/file/d/…/view" className={inputCls} />
        </label>
        {kind === "image" && (
          <label className="mt-4 block">
            <span className="text-sm font-semibold text-navy-800">ছবির বর্ণনা <span className="font-normal text-muted">(ঐচ্ছিক — ক্যাপশন হিসেবে দেখাবে)</span></span>
            <input value={alt} onChange={(e) => setAlt(e.target.value)} className={inputCls} />
          </label>
        )}

        <div className="mt-4 overflow-hidden rounded-xl border border-dashed border-line bg-surface">
          {!url.trim() ? (
            <p className="px-4 py-8 text-center text-sm text-muted">লিংক দিলে এখানে প্রিভিউ দেখাবে</p>
          ) : !src ? (
            <p className="px-4 py-8 text-center text-sm text-brand-red">এই লিংকটি চেনা যাচ্ছে না।</p>
          ) : kind === "image" ? (
            <>
              <img src={src} alt="" className="max-h-60 w-full object-contain" referrerPolicy="no-referrer" onLoad={() => setImgOk(true)} onError={() => setImgOk(false)} />
              {imgOk === false && <p className="px-4 py-3 text-center text-sm text-brand-red">ছবি লোড হচ্ছে না — ফাইলটি &quot;Anyone with the link&quot; করে শেয়ার করা আছে কি?</p>}
            </>
          ) : (
            <iframe src={src} className="aspect-video w-full" allow="autoplay; fullscreen" title="প্রিভিউ" />
          )}
        </div>

        <p className="mt-3 rounded-lg bg-brand-amber-soft px-3 py-2 text-xs leading-relaxed text-[#7a5410]">
          Drive-এ ফাইলে রাইট ক্লিক → <b>Share</b> → General access: <b>Anyone with the link</b> → <b>Copy link</b>। তারপর এখানে পেস্ট করুন।
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold text-muted hover:bg-surface">বাতিল</button>
          <button disabled={!valid} className="rounded-xl bg-navy-800 px-5 py-2 text-sm font-bold text-white disabled:opacity-40">যোগ করুন</button>
        </div>
      </form>
    </Modal>
  );
}

function LinkDialog({ initial, onClose, onApply }: { initial: string; onClose: () => void; onApply: (href: string) => void }) {
  const [href, setHref] = useState(initial);
  return (
    <Modal title="লিংক" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const h = href.trim();
          onApply(h && !/^(https?:|mailto:|tel:|\/|#)/.test(h) ? `https://${h}` : h);
          onClose();
        }}
      >
        <input autoFocus value={href} onChange={(e) => setHref(e.target.value)} placeholder="https://…" className={`${inputCls} mt-5`} />
        <div className="mt-5 flex justify-end gap-2">
          {initial && (
            <button type="button" onClick={() => { onApply(""); onClose(); }} className="mr-auto rounded-xl px-4 py-2 text-sm font-semibold text-brand-red hover:bg-brand-red/10">লিংক সরান</button>
          )}
          <button type="button" onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold text-muted hover:bg-surface">বাতিল</button>
          <button className="rounded-xl bg-navy-800 px-5 py-2 text-sm font-bold text-white">ঠিক আছে</button>
        </div>
      </form>
    </Modal>
  );
}
