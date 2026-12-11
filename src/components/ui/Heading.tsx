import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";
import styles from "./Heading.module.css";

type HeadingProps = ComponentProps<"h1"> & {
  level?: 1 | 2 | 3 | 4;
  /** Visual size, independent of the semantic level. Defaults by level. */
  size?: "sm" | "md" | "lg" | "xl" | "display";
  tone?: "default" | "muted" | "accent-1" | "accent-2" | "accent-3" | "gradient";
};

const defaultSize = { 1: "xl", 2: "lg", 3: "md", 4: "sm" } as const;

export function Heading({
  level = 2,
  size,
  tone = "default",
  className,
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cx(
        styles.heading,
        styles[size ?? defaultSize[level]],
        styles[tone],
        className,
      )}
      {...props}
    />
  );
}
