import type { ReactNode } from "react";

type SkeletonProps = {
  width?: string;
  height?: string;
  rounded?: "none" | "md" | "full";
  className?: string;
  children?: ReactNode;
};

const roundedMap = {
  none: "rounded-none",
  md: "rounded-md",
  full: "rounded-full",
};

export default function Skeleton({
  width = "100%",
  height = "1rem",
  rounded = "md",
  className = "",
  children,
}: SkeletonProps) {
  return (
    <div
      className={`skeleton ${roundedMap[rounded]} ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}