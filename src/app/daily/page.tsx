import type { Metadata } from "next";
import Link from "next/link";
import daily from "@/data/daily.json";
import flower from "@/data/flower.json";
import RoomNav from "../RoomNav";

export const metadata: Metadata = {
  title: "ルナの日常",
  description:
    "Instagramで毎日投稿しているルナの日常を、サイトでも読める場所。アカウントがなくても大丈夫。",
};

const card = "rounded-3xl bg-white/80 p-5 shadow-md shadow-purple-100 sm:p-6";
const sub = "text-sm leading-relaxed text-purple-950/70";

export default function DailyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">ルナの日常</h1>
      <p className="mt-3 leading-relaxed text-purple-900/70">
        Instagramで毎日投稿している、ルナの日常です。
        アカウントを持っていない人にも読んでもらえるように、ここにも同じものを置いています。
      </p>

      <section className={`mt-8 ${card}`}>
        <p className="text-xl">🌱</p>
        <h2 className="mt-1.5 font-bold">今のお花</h2>
        <p className={`mt-1.5 ${sub}`}>{flower.note}</p>
        {flower.linkUrl ? (
          <a
            href={flower.linkUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-400"
          >
            新しい様子を見る →
          </a>
        ) : null}
      </section>

      <section className="mt-8">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {daily.entries.map((entry) => (
            <Link
              key={entry.date}
              href={`/daily/${entry.date}`}
              className="group relative block overflow-hidden rounded-xl shadow-sm ring-1 ring-white/60"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={entry.thumb}
                alt={`${entry.date}の投稿`}
                className="aspect-square w-full object-cover transition group-hover:brightness-105"
                loading="lazy"
              />
              <span className="absolute bottom-1 left-1.5 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-semibold text-white">
                {entry.date.slice(5).replace("-", "/")}
              </span>
            </Link>
          ))}
        </div>
        <p className={`mt-4 ${sub}`}>
          写真を押すと、その日の投稿が開きます。毎日の挨拶（ストーリー）は Instagram で。
        </p>
      </section>
      <RoomNav current="daily" />
    </main>
  );
}
