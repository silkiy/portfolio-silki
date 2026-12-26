import { ImageResponse } from "next/og";
import { WSMark } from "@/components/Portfolio/WSMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f5f1",
        color: "#2e4ccc",
      }}
    >
      <WSMark width={144} height={100} />
    </div>,
    size,
  );
}
