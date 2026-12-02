import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";

/**
 * শেয়ার ইমেজ (Facebook / WhatsApp / Google) — 1200×630।
 * নোট: ইমেজ জেনারেটর বাংলা যুক্তাক্ষর ঠিকমতো জোড়া দিতে পারে না, তাই এখানে শুধু ইংরেজি লেখা।
 */
export const ogSize = { width: 1200, height: 630 };

const file = (...p: string[]) => readFile(path.join(process.cwd(), ...p));

async function assets() {
  const [bold, regular, logo] = await Promise.all([
    file("node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff"),
    file("node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff"),
    file("public/brand/logo-mark.png"),
  ]);
  return { bold, regular, logo: `data:image/png;base64,${logo.toString("base64")}` };
}

export async function brandCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  const { bold, regular, logo } = await assets();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f2340", fontFamily: "Poppins", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "linear-gradient(rgba(140,203,238,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(140,203,238,0.09) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 780 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={logo} width={66} height={80} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 34, color: "white", letterSpacing: -0.5 }}>
                <span style={{ fontWeight: 700 }}>STUDY</span>
                <span style={{ marginLeft: 10 }}>PILLARS</span>
              </div>
              <span style={{ fontSize: 18, color: "rgba(255,255,255,0.6)" }}>Building Strong Foundations.</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 24, fontWeight: 700, color: "#ecad43", letterSpacing: 3, textTransform: "uppercase" }}>{eyebrow}</span>
            <span style={{ marginTop: 14, fontSize: 64, fontWeight: 700, color: "white", lineHeight: 1.1, letterSpacing: -1.5 }}>{title}</span>
            <span style={{ marginTop: 20, fontSize: 28, color: "rgba(255,255,255,0.72)" }}>{subtitle}</span>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              width: 300,
              height: 300,
              borderRadius: 150,
              alignItems: "center",
              justifyContent: "center",
              background: "radial-gradient(circle, rgba(236,173,67,0.25), rgba(15,35,64,0) 70%)",
            }}
          >
            <img src={logo} width={198} height={240} alt="" />
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, display: "flex" }}>
          {["#3d9fd6", "#72b87b", "#ecad43", "#db3d36"].map((c) => (
            <div key={c} style={{ flex: 1, background: c }} />
          ))}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Poppins", data: bold, weight: 700, style: "normal" },
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
