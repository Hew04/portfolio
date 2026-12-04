import Section from "@/components/ui/Section";
import { profile } from "@/data/profile";

// Placeholder home page; the real one is built in feat/home (Phase 6).
export default function Home() {
  return (
    <Section>
      <h1 className="text-hero">{profile.name}</h1>
      <p className="mt-6 text-lead text-subtext1">{profile.title}</p>
    </Section>
  );
}
