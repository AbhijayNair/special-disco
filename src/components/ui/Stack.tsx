import type { ComponentProps, CSSProperties } from "react";
import { cx } from "@/lib/cx";
import styles from "./Stack.module.css";

type Space = 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16;

type StackProps = ComponentProps<"div"> & {
  direction?: "row" | "column";
  gap?: Space;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  wrap?: boolean;
};

/** Flex layout primitive: spacing between children via design tokens. */
export function Stack({
  direction = "column",
  gap = 4,
  align,
  justify,
  wrap,
  className,
  style,
  ...props
}: StackProps) {
  return (
    <div
      className={cx(styles.stack, className)}
      style={{
        flexDirection: direction,
        gap: `var(--space-${gap})`,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? "wrap" : undefined,
        ...style,
      }}
      {...props}
    />
  );
}
