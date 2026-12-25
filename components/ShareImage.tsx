import { ImageResponse } from "next/og";
import Logo from "@/components/Logo";

export const shareImageSize = { width: 1200, height: 630 };

// The picture WhatsApp and other apps show beside a shared link.
export function shareImage(title: string, detail: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, color: "#f1e9df", background: "#1b1815" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44 }}>
          <Logo size={80} />
          brewmap
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: title.length > 28 ? 76 : 104, lineHeight: 1.05, letterSpacing: "-0.03em" }}>{title}</div>
          <div style={{ fontSize: 44, color: "#c99d6c" }}>{detail}</div>
        </div>
      </div>
    ),
    shareImageSize
  );
}
