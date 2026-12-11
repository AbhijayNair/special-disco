import { experience } from "@/content/experience";
import { ExperienceItem } from "@/components/composite";
import { Section } from "@/components/ui";
import styles from "./ExperienceSection.module.css";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Education & Experience">
      <ul className={styles.list}>
        {experience.map((item, i) => (
          <li key={`${item.organization}-${item.role}`}>
            <ExperienceItem item={item} defaultOpen={i === 0} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
