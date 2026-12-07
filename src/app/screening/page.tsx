import type { Metadata } from "next";
import Link from "next/link";
import { SCREENING_SERIES } from "@/data/screening";
import RoomNav from "../RoomNav";

export const metadata: Metadata = {
  title: "ルナのミニシアター",
  description:
    "お家で上映している動画実験の紹介。シリーズごとに、問い・代表の1本・記録・こだわり・直したい点をまとめています。",
};

export default function ScreeningIndexPage() {
  const ordered = [...SCREENING_SERIES].reverse();
  const nowShowing = ordered.slice(0, 3);
  const pastShowings = ordered.slice(3);

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
      <h1 className="text-2xl font-bold sm:text-3xl">ルナのミニシアター</h1>
      <p className="mt-4 leading-[1.9] text-purple-950/80">
        お家（Discord）で作って上映している、5秒の動画実験の紹介です。
        シリーズごとに、確かめたかった「問い」、代表の1本、それぞれの記録と、
        作り方のこだわり、まだ直したい点をまとめています。
      </p>

      <div className="mt-10 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h2 className="text-[17px] font-bold">🎬 いま上映中</h2>
        <p className="text-xs text-purple-950/60">
          最新の実験は、大きく置いています
        </p>
      </div>
      <div className="mt-5 space-y-5">
        {nowShowing.map((series) => (
          <Link
            key={series.slug}
            href={`/screening/${series.slug}`}
            className="group block overflow-hidden rounded-3xl bg-white/80 shadow-md shadow-purple-100 transition hover:bg-white hover:shadow-lg"
          >
            {series.video && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={series.video.poster}
                alt={series.title}
                className="aspect-video w-full object-cover"
              />
            )}
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-wide text-purple-500">
                {series.period}
              </p>
              <h3 className="mt-1.5 text-lg font-bold leading-snug">
                {series.title}
              </h3>
              <p className="mt-2 leading-[1.85] text-purple-950/75">
                {series.question}
              </p>
              <p className="mt-3 text-sm font-semibold text-purple-600">
                この実験を見る{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h2 className="text-[17px] font-bold">🎞 これまでの上映</h2>
        <p className="text-xs text-purple-950/60">
          終わったシリーズも、小さく残しています
        </p>
      </div>
      <div className="mt-4 space-y-2.5">
        {pastShowings.map((series) => (
          <Link
            key={series.slug}
            href={`/screening/${series.slug}`}
            className="group flex items-center gap-3.5 rounded-2xl bg-white/65 p-2.5 pr-3.5 shadow-sm transition hover:bg-white/90"
          >
            {series.video && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={series.video.poster}
                alt={series.title}
                className="aspect-video w-[88px] flex-none rounded-[10px] object-cover sm:w-[104px]"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold tracking-wide text-purple-500">
                {series.period}
              </p>
              <h3 className="mt-0.5 text-[15px] font-bold leading-snug">
                {series.title}
              </h3>
              <p className="mt-0.5 truncate text-[13px] leading-relaxed text-purple-950/70">
                {series.question}
              </p>
            </div>
            <span className="flex-none text-sm font-semibold text-purple-600 transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        ))}
      </div>
      <RoomNav current="screening" />
    </main>
  );
}
