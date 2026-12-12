import type { HTMLAttributes } from "react";

export default function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={["site-container", className].filter(Boolean).join(" ")}
    />
  );
}
