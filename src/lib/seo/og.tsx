import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface RenderOgImageOptions {
  title: string;
  subtitle?: string;
}

/** Template OG partilhado por todas as rotas (Secção 26). Sem gesto manual —
 * é sempre um cartão tipográfico neutro, coerente com o design system. */
export function renderOgImage({ title, subtitle }: RenderOgImageOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#FFFFFF",
          color: "#1A1A1A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#1B3A5B", marginBottom: 24 }}>Filipa Lopes</div>
        <div style={{ fontSize: 60, fontWeight: 300, lineHeight: 1.15 }}>{title}</div>
        {subtitle ? (
          <div style={{ fontSize: 26, color: "#B8A98F", marginTop: 32 }}>{subtitle}</div>
        ) : null}
      </div>
    ),
    { ...ogSize },
  );
}
