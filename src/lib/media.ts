/**
 * Google Drive / YouTube লিংক থেকে সরাসরি দেখানোর মতো URL বানায়।
 * Drive ফাইলটি অবশ্যই "Anyone with the link → Viewer" করে শেয়ার করা থাকতে হবে।
 */

const DRIVE_PATTERNS = [
  /drive\.google\.com\/file\/d\/([\w-]{10,})/,
  /drive\.google\.com\/(?:open|uc|thumbnail)\?(?:.*&)?id=([\w-]{10,})/,
  /docs\.google\.com\/[^/]+\/d\/([\w-]{10,})/,
  /lh3\.googleusercontent\.com\/d\/([\w-]{10,})/,
];

export function driveId(url: string): string | null {
  const u = url.trim();
  for (const re of DRIVE_PATTERNS) {
    const m = u.match(re);
    if (m) return m[1];
  }
  return null;
}

/** যেকোনো ছবির লিংক → <img> এ বসানোর মতো URL। Drive লিংক হলে রূপান্তর করে। */
export function toImageUrl(url: string): string {
  const u = url.trim();
  if (!u) return "";
  const id = driveId(u);
  if (id) return `https://lh3.googleusercontent.com/d/${id}=w1600`;
  return u;
}

function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

/** Drive বা YouTube ভিডিও লিংক → iframe embed URL। চেনা না গেলে null। */
export function toVideoEmbed(url: string): string | null {
  const u = url.trim();
  const d = driveId(u);
  if (d) return `https://drive.google.com/file/d/${d}/preview`;
  const y = youtubeId(u);
  if (y) return `https://www.youtube-nocookie.com/embed/${y}`;
  return null;
}
