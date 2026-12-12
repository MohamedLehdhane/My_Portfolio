import type { HTMLAttributes } from "react";

export default function Container({
  className,
  style,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={className}
      style={{
        ...style,
        width: "100%",
        maxWidth: "1760px",
        marginInline: "auto",
        paddingInline: "clamp(16px, 4.5vw, 88px)",
      }}
    />
  );
}
