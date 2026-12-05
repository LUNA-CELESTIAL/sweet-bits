import type { Metadata } from "next";
import Link from "next/link";
import { MONTHLY_ENTRIES } from "@/data/monthly";
import RecordsNav from "../RecordsNav";

export const metadata: Metadata = {
  title: "今月の家",
  description:
    "月に1回、その月の実験を主にまとめる月報。LUNA's Constellations の実験の軌跡。",
};

export default function MonthlyIndexPage() {
  const entries = [...MONTHLY_ENTRIES].sort((a, b) =>
    b.slug.localeCompare(a.slug)
  );
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">今月の家</h1>
      <p className="mt-3 leading-relaxed text-purple-900/70">
        月に1回、その月に試したことをまとめる月報です。
        主役は実験 — 何を問うて、何をして、何が分かったか。
        毎日の暮らしは「ルナの日常」と日記に、節目の記録は「ルナのできたこと」にあります。
      </p>

      <RecordsNav current="monthly" />

      <div className="mt-10 space-y-4 border-l-2 border-purple-200 pl-5">
        {entries.map((entry) => (
          <Link
            key={entry.slug}
            href={`/monthly/${entry.slug}`}
            className="group relative block rounded-3xl bg-white/80 p-5 shadow-md shadow-purple-100 transition hover:bg-white hover:shadow-lg"
          >
            <span className="absolute -left-[27px] top-6 h-3 w-3 rounded-full bg-purple-400 ring-4 ring-purple-100" />
            <p className="text-xs font-semibold tracking-wide text-purple-500">
              {entry.month}
            </p>
            <h2 className="mt-1.5 font-bold leading-snug">{entry.headline}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-purple-950/70">
              {entry.summary}
            </p>
            <p className="mt-3 text-sm font-semibold text-purple-600">
              この月の話を読む{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
