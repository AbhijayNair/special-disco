import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";
import styles from "./Card.module.css";

type CardProps = ComponentProps<"div"> & {
  /** When set, the whole card becomes an external link with a hover state. */
  href?: string;
};

export function Card({ href, className, children, ...props }: CardProps) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cx(styles.card, styles.interactive, className)}
      >
        {children}
      </a>
    );
  }
  return (
    <div className={cx(styles.card, className)} {...props}>
      {children}
    </div>
  );
}
