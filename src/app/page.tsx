import Hero from "@/components/sections/Hero";
import SkillsMatrix from "@/components/sections/SkillsMatrix";
import AboutMe from "@/components/sections/AboutMe";
import FeaturedProjects from "@/components/sections/Projects";
import ExperienceTimeline from "@/components/sections/Experience";
import GitHubFeed from "@/components/sections/GithubFeed";

export default function Home() {
  return (
    <main className="min-h-screen">
      <section id="hero">
        <Hero />
      </section>

      <section id="about">
        <AboutMe />
      </section>

      <section id="projects">
        <FeaturedProjects />
      </section>

      <section id="skills">
        <SkillsMatrix />
      </section>

      <section id="experience">
        <ExperienceTimeline />
      </section>

      <section id="github">
        <GitHubFeed />
      </section>

      {/* Bonus: AI Assistant placeholder or Contact could go here */}
    </main>
  );
}
