import Link from "next/link";

// ルナのできたこと と月報「今月の家」は、どちらから入っても両方読めるようにする案内。
// ルナのできたこと = 取り組みが一区切りついたときの記録、月報 = その月の実験のまとめ。
export default function RecordsNav({ current }: { current: "dev-log" | "monthly" }) {
  const items = [
    {
      key: "dev-log" as const,
      href: "/dev-log",
      title: "ルナのできたこと",
      note: "一区切りついた取り組みのまとめ",
    },
    {
      key: "monthly" as const,
      href: "/monthly",
      title: "今月の家",
      note: "月報 — その月の実験のまとめ",
    },
  ];
  return (
    <nav className="mt-8 grid gap-3 sm:grid-cols-2">
      {items.map((item) =>
        item.key === current ? (
          <div
            key={item.key}
            className="rounded-3xl bg-purple-600 p-4 text-white shadow-md shadow-purple-200"
          >
            <p className="font-bold">{item.title}</p>
            <p className="mt-0.5 text-xs text-white/80">{item.note}</p>
          </div>
        ) : (
          <Link
            key={item.key}
            href={item.href}
            className="group rounded-3xl bg-white/80 p-4 shadow-md shadow-purple-100 transition hover:bg-white hover:shadow-lg"
          >
            <p className="font-bold text-purple-700">
              {item.title}{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </p>
            <p className="mt-0.5 text-xs text-purple-950/60">{item.note}</p>
          </Link>
        )
      )}
    </nav>
  );
}
