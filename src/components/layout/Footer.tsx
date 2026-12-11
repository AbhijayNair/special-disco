import { socialLinks } from "@/content/site";
import { SocialLinks } from "@/components/composite";
import { Container, Text } from "@/components/ui";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <SocialLinks links={socialLinks} size={20} />
        <Text as="span" size="sm" tone="subtle">
          Built with Next.js
        </Text>
      </Container>
    </footer>
  );
}
