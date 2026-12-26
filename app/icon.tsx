import { ImageResponse } from "next/og";
import { WSMark } from "@/components/Portfolio/WSMark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
        borderRadius: 4,
      }}
    >
      <WSMark width={28} height={20} />
    </div>,
    size,
  );
}
