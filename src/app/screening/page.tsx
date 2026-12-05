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
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
      <h1 className="text-2xl font-bold sm:text-3xl">ルナのミニシアター</h1>
      <p className="mt-4 leading-[1.9] text-purple-950/80">
        お家（Discord）で作って上映している、5秒の動画実験の紹介です。
        シリーズごとに、確かめたかった「問い」、代表の1本、それぞれの記録と、
        作り方のこだわり、まだ直したい点をまとめています。
      </p>

      <div className="mt-10 space-y-5">
        {[...SCREENING_SERIES].reverse().map((series) => (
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
              <h2 className="mt-1.5 text-lg font-bold leading-snug">
                {series.title}
              </h2>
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
      <RoomNav current="screening" />
    </main>
  );
}
