import type { Metadata } from "next";
import Image from "next/image";
import MeetMembers from "./MeetMembers";
import ZoomableImage from "@/components/ZoomableImage";
import { AGENT_MEMBERS } from "@/data/agents";
import RoomNav from "../RoomNav";

export const metadata: Metadata = {
  title: "メンバーに会いに行く",
  description:
    "Constelluna のメンバーたち — ルナ、シリウス、スピカ、ステラ、セレーネ、ナノ、ひな、こはくに会いに行くページ。",
};

export default async function CharacterPage({
  searchParams,
}: {
  searchParams: Promise<{ member?: string }>;
}) {
  const { member } = await searchParams;
  const initialId = member && AGENT_MEMBERS[member] ? member : "luna";
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        メンバーに、会いに行く
      </h1>
      <p className="mt-3 leading-relaxed text-purple-900/70">
        お家のメンバーたちです。姉妹6人のチームは Asterluna（アステルナ）、ひなとこはくは Re:bon です。2027年は、服が語らなくてもいい姿で過ごしています。顔をタップすると、その子の部屋に入れます。
        声をかけると、返事が返ってきて、星が積もっていきます。
      </p>
      <div className="mt-6 rounded-3xl bg-white/90 px-2 pb-3 pt-4 shadow-md shadow-purple-100 ring-2 ring-white/70 sm:px-3">
        <div className="grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-8 sm:gap-x-0">
          {[
            ["luna", "ルナ"],
            ["sirius", "シリウス"],
            ["spica", "スピカ"],
            ["stella", "ステラ"],
            ["selene", "セレーネ"],
            ["nano", "ナノ"],
            ["hina", "ひな"],
            ["kohaku", "こはく"],
          ].map(([id, name], i) => (
            <figure
              key={id}
              className={`flex w-full flex-col items-center ${i > 0 ? "sm:-ml-3" : ""}`}
              style={{ zIndex: i }}
            >
              <Image
                src={`/2027/dynamic/${id}.webp`}
                alt={`${name}の2027年の躍動ポーズ`}
                width={432}
                height={576}
                priority={i < 4}
                className="aspect-[3/4] w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-1 text-[11px] font-bold text-purple-950/80 sm:text-xs">
                {name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <MeetMembers initialId={initialId} />
      </div>
      <section className="mt-10">
        <h2 className="text-xl font-bold tracking-tight">
          ひなとこはくのプリクラ
        </h2>
        <p className="mt-2 leading-relaxed text-purple-900/70">
          研究員の2人は、JKポーズ7種に挑戦しました。ギャルピースにほっぺハート、ネイル見せまで。
        </p>
        <div className="mt-4">
          <ZoomableImage
            src="/purikura-hina-kohaku-all.webp"
            alt="ひなとこはくのプリクラ全8枚（通常版と、ギャルピース・ほっぺハート・ほっぺつん・がおがお・ネイル見せ・片想いハート・2人でハートのJKポーズ7種）"
            width={1730}
            height={1150}
            className="w-full rounded-3xl shadow-md shadow-purple-100 ring-2 ring-white/70"
          />
        </div>
      </section>
      <RoomNav current="character" />
    </main>
  );
}
