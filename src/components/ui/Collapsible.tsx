import { cx } from "@/lib/cx";
import { ChevronDownIcon } from "./icons";
import styles from "./Collapsible.module.css";

type CollapsibleProps = {
  /** Always-visible header content. */
  summary: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
};

/**
 * Expand/collapse built on native <details>: no client JS, accessible
 * and keyboard-friendly by default.
 */
export function Collapsible({ summary, children, defaultOpen, className }: CollapsibleProps) {
  return (
    <details className={cx(styles.details, className)} open={defaultOpen}>
      <summary className={styles.summary}>
        <div className={styles.summaryContent}>{summary}</div>
        <ChevronDownIcon className={styles.chevron} />
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
