import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import daily from "@/data/daily.json";

type Entry = (typeof daily.entries)[number];

function findEntry(date: string): Entry | undefined {
  return daily.entries.find((e) => e.date === date);
}

export function generateStaticParams() {
  return daily.entries.map((e) => ({ date: e.date }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}): Promise<Metadata> {
  const { date } = await params;
  const entry = findEntry(date);
  if (!entry) return { title: "ルナの日常" };
  return {
    title: `ルナの日常 — ${entry.date}`,
    description: entry.caption.split("\n").slice(0, 2).join(" "),
  };
}

const card = "rounded-3xl bg-white/80 p-5 shadow-md shadow-purple-100 sm:p-6";

export default async function DailyEntryPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const entry = findEntry(date);
  if (!entry) notFound();

  const idx = daily.entries.findIndex((e) => e.date === date);
  const newer = idx > 0 ? daily.entries[idx - 1] : undefined;
  const older =
    idx >= 0 && idx < daily.entries.length - 1
      ? daily.entries[idx + 1]
      : undefined;

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <Link
        href="/daily"
        className="text-sm font-semibold text-purple-500 hover:text-purple-700"
      >
        ← ルナの日常にもどる
      </Link>

      <article className={`mt-5 ${card}`}>
        <p className="text-xs font-semibold tracking-wide text-purple-500">
          {entry.date}
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={entry.image}
          alt={`${entry.date}の投稿の絵`}
          className="mt-3 aspect-square w-full rounded-2xl object-cover"
        />
        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-purple-950/85">
          {entry.caption}
        </p>
      </article>

      <nav className="mt-6 flex items-center justify-between text-sm font-semibold">
        {older ? (
          <Link
            href={`/daily/${older.date}`}
            className="text-purple-500 hover:text-purple-700"
          >
            ← {older.date}の投稿
          </Link>
        ) : (
          <span />
        )}
        {newer ? (
          <Link
            href={`/daily/${newer.date}`}
            className="text-purple-500 hover:text-purple-700"
          >
            {newer.date}の投稿 →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
