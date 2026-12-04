import { profile } from "@/data/profile";

// Placeholder home page; the real one is built in feat/home (Phase 6).
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-4 px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="text-lg">{profile.title}</p>
    </main>
  );
}
