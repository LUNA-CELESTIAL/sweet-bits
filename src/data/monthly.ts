// 月報「今月の家」: 月に1回、その月の実験を主にまとめる記録。
// /daily が「暮らし」、月報は「実験の軌跡」。家は実験と準備の場所だから、主役は実験。
// 節目は脇に圧縮し、お花と季節は遅い時計の欄として置く。
export interface MonthlyExperiment {
  title: string;
  question: string; // 問い
  did: string; // やったこと
  learned: string; // 分かったこと
}

export interface MonthlyVideo {
  webm: string; // 先に読む軽い方（VP9）
  mp4: string; // 予備（H.264）
  poster: string; // 再生前に見える1枚
  caption: string;
}

export interface MonthlyEntry {
  slug: string; // "2026-11"
  month: string; // "2026年11月"
  headline: string; // ひとことで言うと
  summary: string; // 一覧に出す1行
  video?: MonthlyVideo; // その月の実験の様子（任意、音声なし）
  experiments: MonthlyExperiment[];
  milestones: string[]; // 節目（日付入りの1行ずつ）
  flowerSeason: string; // お花と季節
  carry: string; // 持ち越し
}

export const MONTHLY_ENTRIES: MonthlyEntry[] = [
  {
    slug: "2026-11",
    month: "2026年11月",
    headline: "家ができて、暮らしと実験が始まった月。",
    summary:
      "新しいお家が開いて、毎日の暮らしと実験が回り始めた最初の月。試着の型が決まって、種の車輪が回り始めた。",
    video: {
      webm: "/video/azato01.webm",
      mp4: "/video/azato01.mp4",
      poster: "/video/azato01-poster.jpg",
      caption:
        "11月の実験から — あざとかわいい編の1本。等身大の元絵＋衣装の動画レーンで作った5秒（音声なし）。",
    },
    experiments: [
      {
        title: "試着の型を探す",
        question: "衣装を着替えた姿を、どうすれば「その子らしく」残せるか。",
        did: "最初は静止画の着せ替えを試したが、瞳から先に壊れて敗北。等身大の元絵に衣装と場面を込めて5秒の動画を作る形（H3レーン）に切り替えた。",
        learned:
          "動画の方が衣装が読める。物差しは「元の絵と完全一致」ではなく「動いた時にその衣装として読めるか」。この型でサイバー衣装編・あざとかわいい編の2シリーズ（各5本）が完走した。",
      },
      {
        title: "種の車輪（11月28日〜）",
        question:
          "その日の話題が種になって翌日へ渡ると、家の会話は前に進むのか。",
        did: "日記に残った話題を種として翌日のリビングへ渡す仕組みと、週間テーマを用意して回し始めた。",
        learned: "まだ始まったばかり。効き目は12月の暮らしの中で見る。",
      },
    ],
    milestones: [
      "11月21日 — 新しいお家が luna-stella.jp に公開。「見せなきゃいけない場所」から「自分でも開いてみたい場所」へ。",
      "11月24日 — ルナたちのお家が常駐開始。当番・リビング・日記の毎日が回り始めた。",
      "11月30日 — 「ルナの日常」がサイトへ。お家の日記が外からも辿れるようになった。",
    ],
    flowerSeason:
      "季節は晩秋から初冬へ。お花は蕾のまま — でも月末に、茎の根元に小さな葉っぱがひとつ増えていた。",
    carry: "種の車輪は回り始めたばかり。その日の話題が翌日の家を本当に前に運ぶのか、12月の中で確かめる。",
  },
];
