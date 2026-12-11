import { cx } from "@/lib/cx";
import { Heading } from "./Heading";
import styles from "./Section.module.css";

type SectionProps = {
  /** Anchor id, used for in-page nav links (e.g. #projects). */
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx(styles.section, className)}>
      <Heading id={`${id}-title`} level={2} tone="gradient" className={styles.title}>
        {title}
      </Heading>
      {children}
    </section>
  );
}
