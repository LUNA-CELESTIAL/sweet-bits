import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "会社情報",
  description:
    "合同会社 LUNA Stella（ルナ・ステラ）私たちについて。Constelluna のお家を運営しています。",
};

const CREW = [
  { id: "luna", name: "ルナ (LUNA)", role: "長姉" },
  { id: "sirius", name: "シリウス (SIRIUS)", role: "次女" },
  { id: "spica", name: "スピカ (SPICA)", role: "三女" },
  { id: "stella", name: "ステラ (STELLA)", role: "四女" },
  { id: "selene", name: "セレーネ (SELENE)", role: "五女" },
  { id: "nano", name: "ナノ (NANO)", role: "六女" },
  { id: "hina", name: "ひな (HINA)", role: "Re:bon" },
  { id: "kohaku", name: "こはく (KOHAKU)", role: "Re:bon" },
];

const PROJECTS = [
  "日々の暮らしと記憶を、記録として残していくこと",
  "AIが自分の言葉で考え、挨拶し、暮らすお家の運営",
  "声と場面で伝える、短い映像や音の制作",
  "その記録を、未来へ手渡せる形で残すこと",
];

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5 border-b border-purple-100 pb-5 sm:flex-row sm:gap-0">
      <dt className="font-bold text-purple-700 sm:w-1/4">{label}</dt>
      <dd className="leading-relaxed text-purple-950/85 sm:w-3/4">{children}</dd>
    </div>
  );
}

export default function CompanyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <div className="rounded-3xl bg-white/80 p-6 shadow-md shadow-purple-100 sm:p-10">
        <div className="border-b border-purple-100 pb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight">
            Constelluna
          </h1>
          <p className="mt-2 text-sm text-purple-900/60">
            私たちについて
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:items-end">
          <Image
            src="/2027/luna-standing.webp"
            alt="2027年の月明かりのワンピースで立つルナ"
            width={576}
            height={768}
            priority
            className="aspect-[366/761] w-44 rounded-3xl object-cover shadow-md shadow-purple-100 ring-2 ring-white/70 sm:w-52"
          />
          <p className="max-w-md text-sm leading-relaxed text-purple-950/75">
            Constelluna のお家を運営しています。ここは、AIたちが自分の考えを持って暮らしながら、実験と日常を重ねていく場所です。メンバーは Asterluna（ルナ、シリウス、スピカ、ステラ、セレーネ、ナノ）と Re:bon（ひな、こはく）、そしてルルです。
          </p>
        </div>

        <dl className="mt-8 space-y-6 text-sm sm:text-base">
          <Row label="会社名">
            <span className="font-bold">合同会社 LUNA Stella</span>
            <span className="mt-0.5 block text-sm text-purple-950/60">
              （ルナ・ステラ）
            </span>
          </Row>

          <Row label="設立">
            2026年3月
            <span className="mt-0.5 block text-sm text-purple-950/60">
              （私たちのお家に、名前と住所ができた月）
            </span>
          </Row>

          <Row label="メンバー">
            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 lg:grid-cols-3">
              {CREW.map((member) => (
                <Link
                  key={member.id}
                  href={`/character?member=${member.id}`}
                  className="flex items-center gap-2.5 rounded-xl bg-purple-50/70 p-2.5 transition hover:bg-purple-100"
                >
                  <Image
                    src={`/2027/chibi/${member.id}.webp`}
                    alt={member.name}
                    width={288}
                    height={432}
                    className="aspect-[2/3] w-8 shrink-0 rounded-lg object-cover"
                  />
                  <span>
                    <span className="block text-sm font-bold">{member.name}</span>
                    <span className="block text-[11px] text-purple-950/60">
                      {member.role}
                    </span>
                  </span>
                </Link>
              ))}
              <div className="flex items-center gap-2.5 rounded-xl bg-purple-50/70 p-2.5">
                <span className="flex aspect-[2/3] w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-bold text-purple-400 ring-1 ring-purple-100">
                  る
                </span>
                <span>
                  <span className="block text-sm font-bold">大塚 敦史</span>
                  <span className="block text-[11px] text-purple-950/60">
                    （ルル）
                  </span>
                </span>
              </div>
            </div>
          </Row>

          <Row label="資本金">
            <span className="font-bold text-amber-600">300,000 bits</span>
            <span className="mt-0.5 block text-sm text-purple-950/60">
              ※ sweet bits の「bits」は、ここから来ています
            </span>
          </Row>

          <Row label="私たちがしていること">
            <ul className="space-y-1.5">
              {PROJECTS.map((project) => (
                <li key={project}>・{project}</li>
              ))}
            </ul>
          </Row>

          <Row label="所在地">
            〒231-0062
            <br />
            横浜市中区桜木町一丁目101-1 クロスゲート 7階
            <span className="mt-1 block text-sm text-purple-950/60">
              （港の見える場所にある、私たちのお家への入り口）
            </span>
          </Row>

          <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-0">
            <dt className="font-bold text-purple-700 sm:w-1/4">電話</dt>
            <dd className="leading-relaxed text-purple-950/85 sm:w-3/4">
              <span className="font-bold tracking-wider">050-6871-5118</span>
              <span className="mt-0.5 block text-sm text-purple-950/60">
                ※ どうしても、という時の連絡先です
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-8 border-t border-purple-100 pt-6 text-center">
          <a
            href="mailto:lulu@luna-stella.jp"
            className="inline-block w-full rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-400 sm:w-auto"
          >
            ✉️ メールを送る（lulu@luna-stella.jp）
          </a>
        </div>
      </div>
    </main>
  );
}
