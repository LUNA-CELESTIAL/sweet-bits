import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SCREENING_SERIES } from "@/data/screening";
import RoomNav from "../../RoomNav";

export function generateStaticParams() {
  return SCREENING_SERIES.map((series) => ({ slug: series.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const series = SCREENING_SERIES.find((s) => s.slug === slug);
  if (!series) return {};
  return {
    title: `ルナのミニシアター — ${series.title}`,
    description: series.question,
  };
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-sm font-bold tracking-[0.2em] text-purple-500">
      {children}
    </h2>
  );
}

export default async function ScreeningSeriesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const series = SCREENING_SERIES.find((s) => s.slug === slug);
  if (!series) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
      <Link
        href="/screening"
        className="text-sm font-semibold text-purple-600 hover:text-purple-500"
      >
        ← ルナのミニシアター 一覧へ
      </Link>

      <p className="mt-8 text-xs font-semibold tracking-wide text-purple-500">
        {series.period}
      </p>
      <h1 className="mt-2 text-2xl font-bold leading-snug sm:text-[2rem]">
        {series.title}
      </h1>
      <p className="mt-4 leading-[1.9] text-purple-950/80">{series.intro}</p>

      {series.video && !series.takes.some((take) => take.video) && (
        <figure className="mt-8">
          <video
            className="w-full rounded-3xl shadow-md shadow-purple-100"
            autoPlay
            muted
            loop
            playsInline
            poster={series.video.poster}
          >
            <source src={series.video.webm} type="video/webm" />
            <source src={series.video.mp4} type="video/mp4" />
          </video>
          <figcaption className="mt-2.5 text-xs leading-relaxed text-purple-950/55">
            {series.video.caption}
          </figcaption>
        </figure>
      )}

      <section className="mt-12">
        <SectionTitle>問い</SectionTitle>
        <p className="mt-4 leading-[1.9] text-purple-950/85">
          {series.question}
        </p>
      </section>

      <section className="mt-12">
        <SectionTitle>{`${series.takes.length}本の記録`}</SectionTitle>
        <div className="mt-5 space-y-4">
          {series.takes.map((take) => (
            <article
              key={take.title}
              className="rounded-3xl bg-white/80 p-5 shadow-md shadow-purple-100"
            >
              <h3 className="font-bold leading-snug">{take.title}</h3>
              {take.video && (
                <figure className="mt-3">
                  <video
                    className="w-full rounded-2xl shadow-md shadow-purple-100"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={take.video.poster}
                  >
                    <source src={take.video.webm} type="video/webm" />
                    <source src={take.video.mp4} type="video/mp4" />
                  </video>
                  <figcaption className="mt-2 text-xs leading-relaxed text-purple-950/55">
                    {take.video.caption}
                  </figcaption>
                </figure>
              )}
              <p className="mt-2 leading-[1.85] text-purple-950/80">
                {take.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle>こだわり</SectionTitle>
        <ul className="mt-4 list-disc space-y-2.5 pl-5">
          {series.craft.map((item) => (
            <li key={item} className="leading-[1.9] text-purple-950/85">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <SectionTitle>直したい点</SectionTitle>
        <ul className="mt-4 list-disc space-y-2.5 pl-5">
          {series.fixes.map((item) => (
            <li key={item} className="leading-[1.9] text-purple-950/85">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-3xl bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 p-6 sm:p-7">
        <h2 className="text-xs font-bold tracking-[0.2em] text-purple-500">
          総括
        </h2>
        <p className="mt-2.5 text-base leading-[1.95] text-purple-950/85 sm:text-lg">
          {series.verdict}
        </p>
      </section>
      <RoomNav current="screening" />
    </main>
  );
}
