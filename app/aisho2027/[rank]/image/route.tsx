import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseShare, TYPES } from '../rank';

// シェアされたときのカード（1200×630）。順位と「2人の型」だけを載せ、生年月日や関係は載せない。
// 下の約90pxは X が題名の帯を重ねるので空けておく。フォントは Zen Maru Gothic（SIL OFL）を、カードで使う字だけに絞ったもの。
const font = readFile(join(process.cwd(), 'assets/zen-maru-gothic-700-aisho.ttf'));

const YELLOW = '#ffd34d';
const NAVY = '#1c2a68';
const WINE = '#933a54';

const circle = (label: string, color: string) => (
  <div style={{ width: 150, height: 150, borderRadius: 75, background: color, color: '#fff', fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{label}</div>
);

export async function GET(_req: Request, { params }: { params: Promise<{ rank: string }> }) {
  const share = parseShare((await params).rank);
  if (share === null) return new Response('Not found', { status: 404 });
  const { rank, type } = share;
  const [name, hook] = TYPES[type - 1];
  const nameSize = Math.min(100, Math.floor(730 / name.length));
  const hookSize = Math.min(54, Math.floor(1000 / hook.length));

  const res = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', color: NAVY, fontFamily: 'Zen Maru Gothic', background: YELLOW, padding: '0 48px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 176 }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 52, lineHeight: 1.35 }}>
            <span>2人の相性は、</span>
            <span>1万組中</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline' }}>
            <span style={{ fontSize: 200, lineHeight: 0.9, letterSpacing: -6 }}>{rank.toLocaleString('en-US')}</span>
            <span style={{ fontSize: 96, marginLeft: 12 }}>位</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff', borderRadius: 32, height: 294, marginTop: 44 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 1064 }}>
            {circle('わたし', NAVY)}
            <div style={{ fontSize: nameSize, lineHeight: 1.2 }}>{name}</div>
            {circle('相手', WINE)}
          </div>
          <div style={{ fontSize: hookSize, lineHeight: 1.2, color: '#a35c00', marginTop: 18 }}>{hook}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: 'Zen Maru Gothic', data: await font, style: 'normal', weight: 700 }] },
  );
  res.headers.set('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable');
  return res;
}
