import type { Experience } from "@/content/types";
import {
  BulletList,
  Card,
  Collapsible,
  Heading,
  MapPinIcon,
  Stack,
  TagList,
  Text,
} from "@/components/ui";
import styles from "./ExperienceItem.module.css";

type ExperienceItemProps = {
  item: Experience;
  defaultOpen?: boolean;
};

export function ExperienceItem({ item, defaultOpen }: ExperienceItemProps) {
  const { kind, organization, role, period, location, highlights, tags } = item;

  return (
    <Card>
      <Collapsible
        defaultOpen={defaultOpen}
        summary={
          <div className={styles.header}>
            <div>
              <Heading level={3} tone={kind === "education" ? "accent-1" : "accent-2"}>
                {organization}
              </Heading>
              <Text tone="muted">{role}</Text>
            </div>
            <Text as="span" size="sm" tone="muted" className={styles.period}>
              {period}
            </Text>
          </div>
        }
      >
        <Stack gap={3}>
          <Stack direction="row" gap={2} align="center">
            <MapPinIcon className={styles.pin} />
            <Text as="span" size="sm" tone="muted">
              {location}
            </Text>
          </Stack>
          <BulletList items={highlights} />
          {tags && <TagList tags={tags} />}
        </Stack>
      </Collapsible>
    </Card>
  );
}
