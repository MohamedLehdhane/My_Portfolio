import { ImageResponse } from "next/og";
import { PERSON_NAME } from "./site-config";

export const alt = `${PERSON_NAME} — Cybersecurity & Digital Trust, ENSAJ`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "88px",
          backgroundColor: "#0A0A0A",
          color: "#FFFFFF",
          fontFamily: "Arial, sans-serif",
          border: "2px solid #262626",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            color: "#22D3EE",
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "1px",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#22D3EE",
            }}
          />
          ENSAJ
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 76,
            lineHeight: 1.05,
            fontWeight: 700,
            letterSpacing: "-3px",
          }}
        >
          {PERSON_NAME}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            color: "#A1A1AA",
            fontSize: 34,
          }}
        >
          Cybersecurity &amp; Digital Trust
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 64,
            color: "#71717A",
            fontSize: 20,
          }}
        >
          Networking · Information Security · Projects
        </div>
      </div>
    ),
    size,
  );
}
