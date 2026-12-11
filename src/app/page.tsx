import { Container } from "@/components/ui";
import { Navbar } from "@/components/layout";
import { AboutSection, ExperienceSection, ProjectsSection } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Container>
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
        </Container>
      </main>
    </>
  );
}
