// 運勢ランキング2027 の総合順位（koyomi-maker/ranking/build.mjs が出す 4536 通り）
export const RANK_TOTAL = 4536;

// 「ズバッと一言」（koyomi-maker/ranking/zubatto.mjs の CORE と同じ文・同じ並び。カード用に改行位置を決めてある）
export const ZUBATTO: readonly (readonly [string, string])[] = [
  ['折れないんじゃなくて、', '曲がれないだけ。'],
  ['ふわっと見えて、', 'いちばんしぶとい。'],
  ['隠したつもりの本音、', '顔に全部出ている。'],
  ['笑って流したこと、', '実は全部覚えている。'],
  ['慎重なんじゃない。', '半分は、面倒なだけ。'],
  ['文句を言いながら、', '結局ぜんぶやる。'],
  ['言っていることは正しい。', '言い方がきつい。'],
  ['平気な顔をして、', 'しっかり傷ついている。'],
  ['自由にさせると強い。', '縛ると、いなくなる。'],
  ['何も言わないだけで、', '全部気づいている。'],
];

export type Share = { rank: number; word: number | null; slug: string };

// 「2067」（順位だけ・以前のリンク）か「2067-2」（順位＋ズバッと一言の番号）だけを受け付ける。それ以外は null
export function parseShare(raw: string): Share | null {
  const m = /^(\d{1,4})(?:-(\d))?$/.exec(raw);
  if (!m) return null;
  const rank = Number(m[1]);
  if (rank < 1 || rank > RANK_TOTAL) return null;
  const word = m[2] === undefined ? null : Number(m[2]);
  return { rank, word, slug: word === null ? String(rank) : `${rank}-${word}` };
}
