import type { Project } from "@/content/types";
import { Card, ExternalLinkIcon, Heading, TagList, Text } from "@/components/ui";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, href } = project;

  return (
    <Card href={href} className={styles.card}>
      <div className={styles.header}>
        <Heading level={3}>{title}</Heading>
        {href && <ExternalLinkIcon className={styles.icon} />}
      </div>
      <Text size="sm" tone="muted" className={styles.description}>
        {description}
      </Text>
      <TagList tags={tags} />
    </Card>
  );
}
