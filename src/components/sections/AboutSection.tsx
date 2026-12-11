import Image from "next/image";
import portrait from "@/assets/portrait.png";
import { site, socialLinks } from "@/content/site";
import { SocialLinks } from "@/components/composite";
import { Section, Text } from "@/components/ui";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <Section id="about" title="About Me">
      <div className={styles.layout}>
        <div className={styles.imageWrap}>
          <Image src={portrait} alt={`${site.fullName}, AI-generated portrait`} className={styles.image} />
        </div>
        <div className={styles.body}>
          {site.about.map((paragraph, i) => (
            <Text key={i} size="lg" tone="muted">
              {paragraph}
            </Text>
          ))}
          <SocialLinks links={socialLinks} />
        </div>
      </div>
    </Section>
  );
}
