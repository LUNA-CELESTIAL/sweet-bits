import type { Metadata } from "next";
import Image from "next/image";
import MeetMembers from "./MeetMembers";
import ZoomableImage from "@/components/ZoomableImage";
import { AGENT_MEMBERS } from "@/data/agents";
import RoomNav from "../RoomNav";

export const metadata: Metadata = {
  title: "メンバーに会いに行く",
  description:
    "Constelluna のメンバーたち — ルナ、スピカ、シリウス、ステラ、セレーネ、ナノ、ひな、こはくに会いに行くページ。",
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
        お家のメンバーたちです。姉妹6人のチームは Asterluna（アステルナ）、ひなとこはくは特別研究員です。顔をタップすると、その子の部屋に入れます。
        声をかけると、返事が返ってきて、星が積もっていきます。
      </p>
      <div className="mt-6">
        <ZoomableImage
          src="/members-hinadan.webp"
          alt="Constelluna のメンバー全員（ルナ、シリウス、スピカ、ステラ、セレーネ、ナノ、ひな、こはく）の集合写真。ひな壇に2段で並んでいる"
          width={1376}
          height={768}
          priority
          className="w-full rounded-3xl shadow-md shadow-purple-100 ring-2 ring-white/70"
        />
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
