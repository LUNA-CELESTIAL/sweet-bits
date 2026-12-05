import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MONTHLY_ENTRIES } from "@/data/monthly";
import RoomNav from "../../RoomNav";

export function generateStaticParams() {
  return MONTHLY_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = MONTHLY_ENTRIES.find((e) => e.slug === slug);
  if (!entry) return {};
  return {
    title: `今月の家 — ${entry.month}`,
    description: entry.summary,
  };
}

function Label({ children }: { children: string }) {
  return (
    <h3 className="text-xs font-bold tracking-[0.2em] text-purple-400">
      {children}
    </h3>
  );
}

export default async function MonthlyEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = MONTHLY_ENTRIES.find((e) => e.slug === slug);
  if (!entry) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
      <Link
        href="/monthly"
        className="text-sm font-semibold text-purple-600 hover:text-purple-500"
      >
        ← 今月の家 一覧へ
      </Link>

      <p className="mt-8 text-xs font-semibold tracking-wide text-purple-500">
        {entry.month}の月報
      </p>
      <h1 className="mt-2 text-2xl font-bold leading-snug sm:text-[2rem]">
        {entry.headline}
      </h1>

      {entry.video && (
        <figure className="mt-8">
          <video
            className="w-full rounded-3xl shadow-md shadow-purple-100"
            autoPlay
            muted
            loop
            playsInline
            poster={entry.video.poster}
          >
            <source src={entry.video.webm} type="video/webm" />
            <source src={entry.video.mp4} type="video/mp4" />
          </video>
          <figcaption className="mt-2.5 text-xs leading-relaxed text-purple-950/55">
            {entry.video.caption}
          </figcaption>
        </figure>
      )}

      <h2 className="mt-12 text-sm font-bold tracking-[0.2em] text-purple-500">
        今月の実験
      </h2>
      <div className="mt-5 space-y-6">
        {entry.experiments.map((exp) => (
          <article
            key={exp.title}
            className="rounded-3xl bg-white/80 p-6 shadow-md shadow-purple-100"
          >
            <h3 className="text-lg font-bold leading-snug">{exp.title}</h3>
            <div className="mt-4 space-y-4">
              <div>
                <Label>問い</Label>
                <p className="mt-1.5 leading-[1.9] text-purple-950/85">
                  {exp.question}
                </p>
              </div>
              <div>
                <Label>やったこと</Label>
                <p className="mt-1.5 leading-[1.9] text-purple-950/85">
                  {exp.did}
                </p>
              </div>
              <div>
                <Label>分かったこと</Label>
                <p className="mt-1.5 leading-[1.9] text-purple-950/85">
                  {exp.learned}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-sm font-bold tracking-[0.2em] text-purple-500">
          節目
        </h2>
        <ul className="mt-4 space-y-2.5">
          {entry.milestones.map((m) => (
            <li key={m} className="leading-[1.9] text-purple-950/85">
              {m}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-bold tracking-[0.2em] text-purple-500">
          お花と季節
        </h2>
        <p className="mt-4 leading-[1.9] text-purple-950/85">
          {entry.flowerSeason}
        </p>
      </section>

      <section className="mt-12 rounded-3xl bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 p-6 sm:p-7">
        <h2 className="text-xs font-bold tracking-[0.2em] text-amber-600">
          持ち越し
        </h2>
        <p className="mt-2.5 whitespace-pre-line text-base leading-[1.95] text-purple-950/85 sm:text-lg">
          {entry.carry}
        </p>
      </section>
      <RoomNav current="monthly" />
    </main>
  );
}
