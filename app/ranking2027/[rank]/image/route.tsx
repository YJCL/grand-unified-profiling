import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseShare, RANK_TOTAL, ZUBATTO } from '../rank';

// シェアされたときのカード（1200×630）。順位とズバッと一言だけを載せ、生年月日や内訳は載せない。
// X の黒い画面でも沈まないよう、明るい地に濃い字。下の約90pxは X が題名の帯を重ねるので空けておく。
// フォントは Zen Maru Gothic（SIL OFL）を、カードで使う字だけに絞ったもの。
const font = readFile(join(process.cwd(), 'assets/zen-maru-gothic-700-ranking.ttf'));

const YELLOW = '#ffd34d';
const NAVY = '#1c2a68';

export async function GET(_req: Request, { params }: { params: Promise<{ rank: string }> }) {
  const share = parseShare((await params).rank);
  if (share === null) return new Response('Not found', { status: 404 });
  const { rank, word } = share;
  const label = word === null ? '4つを合わせた総合順位' : 'ズバッと言うと';
  const lines = word === null ? ['12星座・干支・九星・数秘', 'あなたは何位？'] : ZUBATTO[word];

  const res = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', color: NAVY, fontFamily: 'Zen Maru Gothic', background: YELLOW, padding: '16px 48px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 196 }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 50, lineHeight: 1.3 }}>
            <span>2027年</span>
            <span>運勢ランキング</span>
            <span style={{ fontSize: 40 }}>{`${RANK_TOTAL}通り中`}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline' }}>
            <span style={{ fontSize: 230, lineHeight: 0.9, letterSpacing: -6 }}>{rank}</span>
            <span style={{ fontSize: 100, marginLeft: 12 }}>位</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff', borderRadius: 32, height: 286, marginTop: 8 }}>
          <div style={{ fontSize: 38, color: '#a35c00' }}>{label}</div>
          {lines.map((l) => (
            <div key={l} style={{ fontSize: 82, lineHeight: 1.22 }}>{l}</div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: 'Zen Maru Gothic', data: await font, style: 'normal', weight: 700 }] },
  );
  res.headers.set('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable');
  return res;
}
