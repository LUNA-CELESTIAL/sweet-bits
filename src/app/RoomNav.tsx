import Link from "next/link";

// お部屋案内：読む・見るページ同士を、トップに戻らず行き来するための共通ナビ。
// 現在地は塗りつぶし、それ以外はリンク。置き場所は各ページの下部（記録系の一覧だけ頭にも）。
export type RoomKey =
  | "daily"
  | "screening"
  | "dev-log"
  | "monthly"
  | "diary"
  | "ayumi"
  | "footprint"
  | "korekara"
  | "character";

const ROOMS: { key: RoomKey; href: string; label: string; icon: string }[] = [
  { key: "daily", href: "/daily", label: "ルナの日常", icon: "📔" },
  { key: "screening", href: "/screening", label: "ルナのミニシアター", icon: "🎬" },
  { key: "dev-log", href: "/dev-log", label: "ルナのできたこと", icon: "📖" },
  { key: "monthly", href: "/monthly", label: "今月の家", icon: "🏠" },
  { key: "diary", href: "/diary", label: "みんなの日記", icon: "📓" },
  { key: "ayumi", href: "/ayumi", label: "あゆみ", icon: "📜" },
  { key: "footprint", href: "/footprint", label: "これまでの足跡", icon: "👣" },
  { key: "korekara", href: "/korekara", label: "これから", icon: "🔭" },
  { key: "character", href: "/character", label: "メンバーに会いに行く", icon: "👋" },
];

export default function RoomNav({ current }: { current: RoomKey }) {
  return (
    <nav className="mt-10 border-t border-purple-200/60 pt-5" aria-label="お部屋案内">
      <p className="text-xs font-semibold tracking-wide text-purple-500">
        お部屋案内 — ほかのお部屋へ
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {ROOMS.map((room) =>
          room.key === current ? (
            <span
              key={room.key}
              className="rounded-full bg-purple-500 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm"
              aria-current="page"
            >
              {room.icon} {room.label}
            </span>
          ) : (
            <Link
              key={room.key}
              href={room.href}
              className="rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-semibold text-purple-900 shadow-sm transition hover:bg-white"
            >
              {room.icon} {room.label}
            </Link>
          )
        )}
      </div>
    </nav>
  );
}
