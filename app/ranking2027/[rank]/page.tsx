import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { parseShare, RANK_TOTAL } from './rank';

// シェア用の入口。X や LINE には順位入りのカードを見せ、人が開いたら本体（/ranking2027.html）へ移す。
// 本体は静的HTMLなので、順位ごとのカードはここで出し分ける。
const DEST = '/ranking2027.html';

type Props = { params: Promise<{ rank: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const share = parseShare((await params).rank);
  if (share === null) return { title: '2027年 運勢ランキング｜Orba' };
  const { rank, slug } = share;
  const title = `2027年の運勢ランキング、${RANK_TOTAL}通り中${rank}位でした！`;
  const description = '12星座・干支・九星・数秘の4つを合わせた総合順位。生年月日を入れると、あなたの順位が分かります。';
  const image = { url: `/ranking2027/${slug}/image`, width: 1200, height: 630, alt: `${RANK_TOTAL}通り中${rank}位` };
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: DEST },
    openGraph: { type: 'website', siteName: 'Orba', title, description, url: `/ranking2027/${slug}`, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function RankSharePage({ params }: Props) {
  const share = parseShare((await params).rank);
  if (share === null) notFound();
  const { rank } = share;
  // utm などのパラメータはそのまま本体へ渡す（計測は本体の diagnosis_view で取る）
  const go = `location.replace(${JSON.stringify(DEST)}+location.search)`;
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, background: '#0c1233', color: '#f4f1e8', textAlign: 'center', padding: 24 }}>
      <script dangerouslySetInnerHTML={{ __html: go }} />
      <p>2027年 運勢ランキング</p>
      <p style={{ fontSize: 28 }}>{RANK_TOTAL}通り中 {rank}位</p>
      <a href={DEST} style={{ color: '#e9c77b', textDecoration: 'underline' }}>あなたの順位を見る</a>
    </main>
  );
}
