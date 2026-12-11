import { cx } from "@/lib/cx";
import styles from "./BulletList.module.css";

type BulletListProps = {
  items: React.ReactNode[];
  className?: string;
};

export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul className={cx(styles.list, className)}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
