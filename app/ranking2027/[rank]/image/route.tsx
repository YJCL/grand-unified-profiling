import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseRank, RANK_TOTAL } from '../rank';

// シェアされたときのカード（1200×630）。順位だけを載せ、生年月日や内訳は載せない。
// フォントは Zen Maru Gothic（SIL OFL）を、カードで使う字だけに絞ったもの。
const font = readFile(join(process.cwd(), 'assets/zen-maru-gothic-700-ranking.ttf'));

const GOLD = '#e9c77b';
const INK = '#f4f1e8';

export async function GET(_req: Request, { params }: { params: Promise<{ rank: string }> }) {
  const { rank: raw } = await params;
  const rank = parseRank(raw);
  if (rank === null) return new Response('Not found', { status: 404 });

  const res = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', color: INK, fontFamily: 'Zen Maru Gothic', background: 'linear-gradient(#1b2a6b, #0c1233)', padding: '0 70px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, color: GOLD, lineHeight: 1 }}>2027</div>
          <div style={{ fontSize: 58, marginTop: 10 }}>運勢ランキング</div>
          <div style={{ fontSize: 26, marginTop: 18, color: 'rgba(244,241,232,.8)', display: 'flex', flexDirection: 'column', lineHeight: 1.5 }}>
            <span>12星座・干支・九星・数秘</span>
            <span>4つを合わせた総合順位</span>
          </div>
          <div style={{ fontSize: 24, marginTop: 40, color: 'rgba(244,241,232,.55)' }}>orba.life</div>
        </div>
        <div style={{ width: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(255,255,255,.08)', border: '3px solid rgba(233,199,123,.7)', borderRadius: 28, padding: '34px 20px 30px' }}>
          <div style={{ fontSize: 38, display: 'flex' }}>{`${RANK_TOTAL}通り中`}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', color: GOLD, marginTop: 4 }}>
            <span style={{ fontSize: 170, lineHeight: 1.05 }}>{rank}</span>
            <span style={{ fontSize: 72, marginLeft: 8 }}>位</span>
          </div>
          <div style={{ fontSize: 40, marginTop: 2 }}>でした！</div>
          <div style={{ marginTop: 26, background: GOLD, color: '#0c1233', borderRadius: 16, padding: '12px 36px', fontSize: 32 }}>あなたは何位？</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: 'Zen Maru Gothic', data: await font, style: 'normal', weight: 700 }] },
  );
  res.headers.set('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable');
  return res;
}
