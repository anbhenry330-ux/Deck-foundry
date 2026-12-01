/**
 * 依卡表內容（奶爸工作室 deck API 回傳的寶可夢卡）判斷屬於 tier-list.ts 哪個牌組。
 * 規則由上到下比對，第一個符合的就是答案；都不符合回傳 null（不收錄）。
 * 關鍵卡要求 ≥2 張，避免把只放 1 張當工具卡的牌組誤判。
 */

const norm = (s) => String(s || "").replace(/[\s​-‍﻿]/g, "");

/** @param {{name_tw:string, card_type:string, 張數:number|string}[]} deck */
export function pokemonCounts(deck) {
  const q = new Map();
  for (const c of deck || []) {
    if (c.card_type !== "寶可夢") continue;
    const k = norm(c.name_tw);
    q.set(k, (q.get(k) || 0) + Number(c["張數"] || 0));
  }
  return q;
}

const has = (q, name, min = 1) => (q.get(norm(name)) || 0) >= min;
const any = (q, names, min = 1) => names.some((n) => has(q, n, min));
const sum = (q, names) => names.reduce((s, n) => s + (q.get(norm(n)) || 0), 0);

const DRAGAPULT = "多龍巴魯托ex";

/** 規則有變動時加 1：sync-results.mjs 會把之前略過的卡表重新判斷一次 */
export const CLASSIFIER_VERSION = 2;

/** [slug, (q) => boolean]，順序即優先順序 */
const RULES = [
  // 多龍系：先判斷特定組合，其餘才歸「其他多龍」
  ["blaziken-dragapult", (q) => has(q, DRAGAPULT, 2) && has(q, "火焰雞ex")],
  // 使用者規則：多龍卡表只要有土龍弟弟/土龍節節，就歸土龍多龍（火焰雞除外，優先於魔靈）
  ["ground-dragapult", (q) => has(q, DRAGAPULT, 2) && any(q, ["土龍弟弟", "土龍節節", "土龍節節ex"])],
  ["ghost-dragapult", (q) => has(q, DRAGAPULT, 2) && has(q, "黑夜魔靈")],
  ["dragapult-ex", (q) => has(q, DRAGAPULT, 2)],

  // 雙主軸組合
  ["froslass-lopunny", (q) => has(q, "超級長耳兔ex", 2) && has(q, "超級雪妖女ex")],
  ["starmie-froslass", (q) => has(q, "超級雪妖女ex", 2) && has(q, "超級寶石海星ex")],
  ["zamazenta-trevenant", (q) => has(q, "赫普的朽木妖", 2) && has(q, "赫普的蒼響ex")],
  // 超級大針蜂ex 在 API 常沒有中文名，只看奧利瓦ex
  ["beedrill-arboliva", (q) => has(q, "奧利瓦ex", 2)],

  // 單一主軸
  ["lopunny", (q) => has(q, "超級長耳兔ex", 2)],
  ["honey-serpent", (q) => has(q, "蜜集大蛇ex", 2)],
  ["venusaur", (q) => has(q, "超級妙蛙花ex", 2)],
  ["raging-bolt", (q) => has(q, "猛雷鼓ex", 2)],
  ["rayquaza", (q) => has(q, "超級烈空坐ex", 2)],
  ["zoroark", (q) => has(q, "N的索羅亞克ex", 2)],
  ["garchomp", (q) => has(q, "竹蘭的烈咬陸鯊ex", 2)],
  ["greninja", (q) => sum(q, ["甲賀忍蛙ex", "超級甲賀忍蛙ex"]) >= 2],
  ["grimmsnarl", (q) => sum(q, ["瑪俐的長毛巨魔ex", "瑪俐的詐唬魔"]) >= 2 && has(q, "瑪俐的搗蛋小妖", 2)],
  ["honchkrow", (q) => has(q, "火箭隊的烏鴉頭頭", 2)],
  ["rocket-mewtwo", (q) => has(q, "火箭隊的超夢ex", 2)],
  ["bellibolt", (q) => has(q, "奇樹的電肚蛙ex", 2)],
  ["mega-manectric", (q) => has(q, "超級雷電獸ex", 2)],
  ["zeraora", (q) => has(q, "超級捷拉奧拉ex", 2)],
  ["dragonite", (q) => has(q, "超級快龍ex", 2)],
  ["zygarde", (q) => has(q, "超級基格爾德ex", 2)],
  ["lucario", (q) => has(q, "超級路卡利歐ex", 2)],
  ["decidueye", (q) => has(q, "狙射樹梟ex", 2)],
  ["crustle", (q) => has(q, "岩殿居蟹", 2)],
  ["golisopod", (q) => has(q, "超級具甲武者ex", 2)],
  ["abomasnow", (q) => has(q, "超級暴雪王ex", 2)],
  ["cryogonal", (q) => has(q, "冰岩怪", 2)],
  ["wailord", (q) => has(q, "吼鯨王ex", 2)],
  ["darkrai", (q) => has(q, "超級達克萊伊ex", 2)],
  ["malamar", (q) => has(q, "超級烏賊王ex", 2)],
  ["charizard", (q) => sum(q, ["超級噴火龍Xex", "超級噴火龍Yex"]) >= 2],
  ["mega-diancie", (q) => has(q, "超級蒂安西ex", 2)],
  ["archaludon", (q) => has(q, "鋁鋼橋龍ex", 2)],
  ["dragon-diglett", (q) => has(q, "超級龍頭地鼠ex", 2)],
  ["cinccino", (q) => has(q, "奇諾栗鼠ex", 2)],
  ["aegislash", (q) => has(q, "雙劍鞘", 2)],
  ["slowking", (q) => has(q, "呆呆王", 2)],
  ["alakazam", (q) => has(q, "胡地", 2)],
  ["toucannon", (q) => has(q, "銃嘴大鳥", 2)],
  ["hua-yin", (q) => has(q, "破破舵輪", 2)],
  ["gou-zan-gou", (q) => has(q, "夠讚狗", 2)],
  ["festival-dance", (q) => has(q, "啪咚猴", 2) && any(q, ["金魚王", "角金魚"])],
  ["relicanth", (q) => has(q, "古空棘魚", 2)],
  ["fossil-box", (q) => has(q, "原蓋海龜", 2)],
  ["igglybuff", (q) => has(q, "寶寶丁", 3)],
  ["bug-panic", (q) => [has(q, "雨翅蛾", 2), has(q, "三蜜蜂", 2), has(q, "圓絲蛛", 2), has(q, "燒火蚣", 2)].filter(Boolean).length >= 2],

  // BOX 類放最後：袋獸要 ≥2 張才算主軸，否則有皮皮ex＋碧草面具的歸皮皮草碰BOX
  ["mega-kangaskhan", (q) => has(q, "超級袋獸ex", 2)],
  ["clefairy-grass-box", (q) => has(q, "莉莉艾的皮皮ex", 2) && has(q, "厄鬼椪碧草面具ex")],
];

/** @returns {string|null} */
export function classifyDeck(deck) {
  const q = pokemonCounts(deck);
  if (q.size === 0) return null;
  for (const [slug, test] of RULES) if (test(q)) return slug;
  return null;
}
