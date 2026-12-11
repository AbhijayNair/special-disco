import type { SocialLink } from "@/content/types";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui";
import { cx } from "@/lib/cx";
import styles from "./SocialLinks.module.css";

const icons = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
} satisfies Record<SocialLink["platform"], unknown>;

type SocialLinksProps = {
  links: SocialLink[];
  /** Icon size in px. */
  size?: number;
  className?: string;
};

export function SocialLinks({ links, size = 28, className }: SocialLinksProps) {
  return (
    <ul className={cx(styles.list, className)}>
      {links.map(({ platform, label, href }) => {
        const Icon = icons[platform];
        return (
          <li key={platform}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.link}>
              <Icon size={size} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
