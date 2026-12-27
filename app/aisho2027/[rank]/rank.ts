// 相性ランキング（koyomi-maker/aisho/）の順位と「2人の型」。型は koyomi-maker/aisho/share-card.mjs が書き出す（手で直さない）
export const RANK_TOTAL = 10000;

export const TYPES: readonly (readonly [string, string])[] = [
  ['磁石の2人', '用もないのに、また会っている。'],
  ['二人三脚の2人', '足並みはそろう。行き先は決めていない。'],
  ['待ち合わせの2人', '会えば楽しい。会うまでが長い。'],
  ['映画の2人', '気になるのに、毎回ひと波乱。'],
  ['ふたごの2人', '考えることが同じ。サボる所も同じ。'],
  ['親友の2人', '何年空いても、3秒で元に戻る。'],
  ['ご近所の2人', '仲はいい。でも、知らないことも多い。'],
  ['ライバルの2人', '似ているから、いちばん腹が立つ。'],
  ['ひだまりの2人', '片方が元気なら、もう片方も元気。'],
  ['チームの2人', '役割が決まると、急に強い。'],
  ['先生と生徒の2人', '教えているつもりが、教わっている。'],
  ['世話焼きの2人', 'よかれと思って、がだいたい余計。'],
  ['漫才の2人', 'ツッコミが止まらないのに、離れない。'],
  ['作戦会議の2人', '意見は割れる。結果は出る。'],
  ['異文化交流の2人', '「え、そうなの？」が、ずっと続く。'],
  ['花火の2人', '近すぎると熱い。離れると見とれる。'],
];

export type Share = { rank: number; type: number; slug: string };

// 「1344-16」（順位と、型の番号1〜16）だけを受け付ける。それ以外は null。生年月日や名前は受け取らない
export function parseShare(raw: string): Share | null {
  const m = /^([1-9]\d{0,4})-([1-9]\d?)$/.exec(raw);
  if (!m) return null;
  const rank = Number(m[1]), type = Number(m[2]);
  if (rank > RANK_TOTAL || type > TYPES.length) return null;
  return { rank, type, slug: `${rank}-${type}` };
}
