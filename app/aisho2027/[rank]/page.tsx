import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { parseShare, TYPES } from './rank';

// シェア用の入口。X や LINE には順位と「2人の型」入りのカードを見せ、人が開いたら本体（/aisho2027.html）へ移す。
// 作りは /ranking2027/[rank] と同じ。
const DEST = '/aisho2027.html';

type Props = { params: Promise<{ rank: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const share = parseShare((await params).rank);
  if (share === null) return { title: '相性ランキング｜Orba' };
  const { rank, type, slug } = share;
  const name = TYPES[type - 1][0];
  const title = `「${name}」相性は1万組中${rank.toLocaleString('en-US')}位でした！`;
  const description = '2人の生年月日を入れると、相性の順位と、16種類の「2人の型」が分かります。登録不要・無料。';
  const image = { url: `/aisho2027/${slug}/image`, width: 1200, height: 630, alt: `${name} 1万組中${rank}位` };
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: DEST },
    openGraph: { type: 'website', siteName: 'Orba', title, description, url: `/aisho2027/${slug}`, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function AishoSharePage({ params }: Props) {
  const share = parseShare((await params).rank);
  if (share === null) notFound();
  const { rank, type } = share;
  // ?s=x などのパラメータはそのまま本体へ渡す（計測は本体の diagnosis_view で取る）
  const go = `location.replace(${JSON.stringify(DEST)}+location.search)`;
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, background: '#1c2a68', color: '#fff', textAlign: 'center', padding: 24 }}>
      <script dangerouslySetInnerHTML={{ __html: go }} />
      <p>相性ランキング 1万組中 {rank.toLocaleString('en-US')}位</p>
      <p style={{ fontSize: 28 }}>{TYPES[type - 1][0]}</p>
      <a href={DEST} style={{ color: '#ffd34d', textDecoration: 'underline' }}>2人の相性を見る</a>
    </main>
  );
}
