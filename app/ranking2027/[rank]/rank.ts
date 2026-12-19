// 運勢ランキング2027 の総合順位（koyomi-maker/ranking/build.mjs が出す 4536 通り）
export const RANK_TOTAL = 4536;

// 1〜4536 の整数だけを受け付ける。それ以外は null
export function parseRank(raw: string): number | null {
  if (!/^\d{1,4}$/.test(raw)) return null;
  const n = Number(raw);
  return n >= 1 && n <= RANK_TOTAL ? n : null;
}
