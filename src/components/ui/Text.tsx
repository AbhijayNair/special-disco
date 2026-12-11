import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";
import styles from "./Text.module.css";

type TextProps = ComponentProps<"p"> & {
  as?: "p" | "span" | "div";
  size?: "xs" | "sm" | "md" | "lg";
  tone?: "default" | "muted" | "subtle";
};

export function Text({
  as: Tag = "p",
  size = "md",
  tone = "default",
  className,
  ...props
}: TextProps) {
  return (
    <Tag className={cx(styles[size], styles[tone], className)} {...props} />
  );
}
