import { cx } from "@/lib/cx";
import styles from "./Tag.module.css";

type Accent = 1 | 2 | 3;

type TagProps = {
  children: React.ReactNode;
  /** Hover color, from the accent tokens. */
  accent?: Accent;
  className?: string;
};

export function Tag({ children, accent = 1, className }: TagProps) {
  return <span className={cx(styles.tag, styles[`accent${accent}`], className)}>{children}</span>;
}

/** Hover colors cycle through this order, matching the original site. */
const accentCycle: Accent[] = [3, 2, 1];

type TagListProps = {
  tags: string[];
  className?: string;
};

export function TagList({ tags, className }: TagListProps) {
  return (
    <ul className={cx(styles.list, className)}>
      {tags.map((tag, i) => (
        <li key={tag}>
          <Tag accent={accentCycle[i % accentCycle.length]}>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
