import Link from "next/link";
import Logo from "@/components/Logo";
import TrackCard from "@/components/TrackCard";
import { trackList } from "@/data/playbook";

export default function Home() {
  return (
    <div className="min-h-screen bg-page">
      <header className="border-b border-line">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <Logo />
          <Link
            href="/dashboard"
            className="text-sm text-muted hover:text-ink transition-colors"
          >
            Kapacitetsöversikt →
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-14 flex flex-col gap-12">
        <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
          <h1 className="text-[28px] font-medium text-ink">Testbäddsguiden</h1>
          <p className="text-base text-muted leading-relaxed">
            En steg-för-steg-arbetsbok för att etablera, driva eller skala en
            testbädd.
          </p>
          <span className="inline-block text-xs text-muted border border-line rounded-full px-3 py-1.5 bg-card">
            Baserad på Helsingborgs testbäddsplaybook · ENoLL-standard
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {trackList.map((track, i) => (
            <TrackCard key={track.meta.id} track={track} index={i} />
          ))}
        </div>

        <div className="text-center text-xs text-muted bg-card border border-line rounded-md px-5 py-4 max-w-2xl mx-auto">
          Dina svar sparas lokalt i din webbläsare. Inget skickas till någon
          server. Du kan avbryta och återuppta när som helst.
        </div>
      </main>
    </div>
  );
}
