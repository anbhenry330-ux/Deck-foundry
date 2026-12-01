/**
 * sync-results.mjs — 自動同步「上位卡表」
 * ------------------------------------------------------------------
 * 來源：
 *   1. Limitless TCG（https://limitlesstcg.com/tournaments）海外大賽前 32 名
 *   2. 奶爸工作室（https://www.ptcgtw.shop/DJ）日本卡表
 *
 * 結果寫入 src/data/synced-results.json（tournament-results.ts 會合併進來）。
 * 已處理過但無法對應牌組的奶爸卡表記在 scripts/sync-state.json，下次不再重抓。
 *
 * 用法：node scripts/sync-results.mjs
 * GitHub Action（.github/workflows/sync-results.yml）每天自動執行並 commit。
 *
 * 收錄規則：
 *   - Limitless：tournament-results.ts 尚未收錄的賽事，前 32 名；牌組名稱用
 *     LIMITLESS_ARCHETYPES 對應，對應不到的 deckSlug 為 null（與既有資料一致）。
 *     日本賽事跳過（日本卡表改由奶爸工作室收錄，避免重複）。
 *   - 奶爸工作室：依卡表內容（deck API）用 deck-classifier.mjs 判斷牌組，
 *     判斷不出來的不收錄；排除兒童組／少年組／シニア／ジュニア／スクランブル。
 * ------------------------------------------------------------------
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CLASSIFIER_VERSION, classifyDeck } from "./deck-classifier.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STATIC_FILE = path.join(ROOT, "src/data/tournament-results.ts");
const OUT_FILE = path.join(ROOT, "src/data/synced-results.json");
const STATE_FILE = path.join(ROOT, "scripts/sync-state.json");

/** 奶爸卡表最早收錄日期（此日之前已由人工整理在 tournament-results.ts） */
const PTCGTW_CUTOFF = "2026-09-20";
/** 奶爸會回頭補舊日期的卡表，每次往回多看幾天 */
const PTCGTW_LOOKBACK_DAYS = 10;
const PTCGTW_MAX_PAGES = 400;
const CONCURRENCY = 6;
const UA = "Mozilla/5.0 (compatible; DeckFoundrySync/1.0)";

// ---------------------------------------------------------------- utils

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url, init = {}, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, {
        ...init,
        headers: { "User-Agent": UA, ...(init.headers || {}) },
        signal: AbortSignal.timeout(30000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      if (i >= tries) throw new Error(`${url}: ${err.message}`);
      await sleep(1500 * i);
    }
  }
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}

const decode = (s) =>
  String(s)
    .replace(/&#0?39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
const stripTags = (s) => decode(String(s).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "")).trim();
const daysBefore = (iso, n) => new Date(Date.parse(iso) - n * 86400000).toISOString().slice(0, 10);

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

// ---------------------------------------------------------------- Limitless

/** Limitless 牌組名稱 → tier-list slug（由既有資料反推＋人工補） */
const LIMITLESS_ARCHETYPES = {
  "Alakazam Dudunsparce": "alakazam",
  Alakazam: "alakazam",
  "Clefairy Ogerpon": "clefairy-grass-box",
  Crustle: "crustle",
  "Cynthia's Garchomp": "garchomp",
  Dhelmise: "hua-yin",
  "Diancie Dusknoir": "mega-diancie",
  "Mega Diancie": "mega-diancie",
  "Dragapult Blaziken": "blaziken-dragapult",
  "Dragapult Dudunsparce": "ground-dragapult",
  "Dragapult Dusknoir": "ghost-dragapult",
  "Festival Lead": "festival-dance",
  "Seaking Festival Lead": "festival-dance",
  Greninja: "greninja",
  "Mega Greninja": "greninja",
  "Hop's Trevenant": "zamazenta-trevenant",
  Hydrapple: "honey-serpent",
  "Kangaskhan Bouffalant": "mega-kangaskhan",
  "Mega Kangaskhan": "mega-kangaskhan",
  "Lopunny Dudunsparce": "lopunny",
  "Lopunny Dusknoir": "lopunny",
  "Mega Lopunny": "lopunny",
  "Froslass Lopunny": "froslass-lopunny",
  "Lucario Hariyama": "lucario",
  "Mega Lucario": "lucario",
  "Mega Absol Box": "dark-box",
  "Mega Excadrill": "dragon-diglett",
  "N's Zoroark": "zoroark",
  "Okidogi Barbaracle": "gou-zan-gou",
  "Raging Bolt Ogerpon": "raging-bolt",
  "Raging Bolt": "raging-bolt",
  "Rocket's Honchkrow": "honchkrow",
  "Rocket's Mewtwo": "rocket-mewtwo",
  Slowking: "slowking",
  "Starmie Froslass": "starmie-froslass",
  "Tera Box": "tera-box",
  "Mega Rayquaza": "rayquaza",
  "Mega Venusaur": "venusaur",
  Toucannon: "toucannon",
  "Grimmsnarl Froslass": "grimmsnarl",
  "Marnie's Grimmsnarl": "grimmsnarl",
  Archaludon: "archaludon",
  "Mega Charizard X": "charizard",
  "Mega Charizard Y": "charizard",
  "Mega Charizard": "charizard",
  Charizard: "charizard",
  "Mega Dragonite": "dragonite",
  "Mega Zygarde": "zygarde",
  "Mega Manectric": "mega-manectric",
  "Mega Zeraora": "zeraora",
  "Iono's Bellibolt": "bellibolt",
  Decidueye: "decidueye",
  "Mega Golisopod": "golisopod",
  "Mega Abomasnow": "abomasnow",
  "Mega Darkrai": "darkrai",
  "Mega Malamar": "malamar",
  Wailord: "wailord",
  Aegislash: "aegislash",
  Cinccino: "cinccino",
  Relicanth: "relicanth",
};

const COUNTRY_ZH = {
  US: "美國", CA: "加拿大", MX: "墨西哥", BR: "巴西", AR: "阿根廷", CL: "智利", PE: "秘魯", CO: "哥倫比亞",
  GB: "英國", DE: "德國", FR: "法國", IT: "義大利", ES: "西班牙", NL: "荷蘭", BE: "比利時", PL: "波蘭",
  PT: "葡萄牙", AT: "奧地利", CH: "瑞士", SE: "瑞典", DK: "丹麥", NO: "挪威", FI: "芬蘭", CZ: "捷克",
  AU: "澳洲", NZ: "紐西蘭", KR: "韓國", ID: "印尼", SG: "新加坡", MY: "馬來西亞", TH: "泰國", PH: "菲律賓",
  TW: "台灣", HK: "香港", JP: "日本", ZA: "南非",
};
const CITY_ZH = {
  "New Orleans": "紐奧良", Baltimore: "巴爾的摩", Louisville: "路易維爾", Indianapolis: "印第安納波利斯",
  "Los Angeles": "洛杉磯", Frankfurt: "法蘭克福", Stuttgart: "斯圖加特", Dortmund: "多特蒙德",
  Brisbane: "布里斯本", Melbourne: "墨爾本", Sydney: "雪梨", Recife: "累西腓", "São Paulo": "聖保羅",
  Campinas: "坎皮納斯", Nice: "尼斯", Lille: "里爾", Puebla: "普埃布拉", Monterrey: "蒙特雷",
  Gdańsk: "格但斯克", "Buenos Aires": "布宜諾斯艾利斯", Lima: "利馬", Santiago: "聖地牙哥",
  Turin: "杜林", Bologna: "波隆那", Utrecht: "烏特勒支", Birmingham: "伯明罕", London: "倫敦",
  Toronto: "多倫多", Vancouver: "溫哥華", Atlanta: "亞特蘭大", Dallas: "達拉斯", Portland: "波特蘭",
  Sacramento: "沙加緬度", Milwaukee: "密爾瓦基", Hartford: "哈特福", Seattle: "西雅圖",
};

function limitlessRegion(name, country) {
  const c = COUNTRY_ZH[country] || country || "";
  const city = Object.keys(CITY_ZH).find((k) => name.includes(k));
  return city ? `${c}・${CITY_ZH[city]}` : c;
}

function parseLimitlessIndex(html) {
  const events = [];
  const re = /<tr[^>]*data-date="([^"]+)"[^>]*>/g;
  let m;
  while ((m = re.exec(html))) {
    const attrs = Object.fromEntries([...m[0].matchAll(/data-([a-z]+)="([^"]*)"/g)].map((a) => [a[1], decode(a[2])]));
    const id = html.slice(m.index, m.index + 1500).match(/href="\/tournaments\/(\d+)"/)?.[1];
    if (id) events.push({ id, ...attrs });
  }
  return events;
}

async function limitlessSlug(archetype, listUrl, state) {
  const mapped = LIMITLESS_ARCHETYPES[archetype];
  if (mapped) return mapped;
  if (!/Dragapult/.test(archetype)) return null;
  // 其他多龍：卡表有土龍弟弟/土龍節節 → 土龍多龍（使用者規則）
  if (!listUrl) return "dragapult-ex";
  if (state.listSlugs[listUrl]) return state.listSlugs[listUrl];
  const html = await fetchText(listUrl);
  const slug = /Dunsparce|Dudunsparce/i.test(html) ? "ground-dragapult" : "dragapult-ex";
  state.listSlugs[listUrl] = slug;
  return slug;
}

async function syncLimitless(staticText, synced, state) {
  const staticIds = new Set([...staticText.matchAll(/limitlesstcg\.com\/tournaments\/(\d+)"/g)].map((m) => m[1]));
  const staticMax = [...staticText.matchAll(/date: "([^"]+)",[^}]*?standingsUrl: "https:\/\/limitlesstcg\.com\/tournaments\//g)]
    .map((m) => m[1])
    .sort()
    .pop();
  const events = parseLimitlessIndex(await fetchText("https://limitlesstcg.com/tournaments")).filter(
    (e) =>
      !staticIds.has(e.id) &&
      e.country !== "JP" &&
      /^standard/.test(e.format || "") &&
      (!staticMax || e.date >= staticMax),
  );

  let added = 0;
  for (const ev of events) {
    const url = `https://limitlesstcg.com/tournaments/${ev.id}`;
    const html = await fetchText(url);
    const rows = [...html.matchAll(/<tr data-rank="(\d+)" data-name="([^"]*)" data-country="[^"]*" data-deck="([^"]*)"\s*>([\s\S]*?)<\/tr>/g)]
      .map((r) => ({
        rank: Number(r[1]),
        player: decode(r[2]),
        deck: decode(r[3]),
        list: r[4].match(/href="(\/decks\/list\/\d+)"/)?.[1],
      }))
      .filter((r) => r.rank <= 32 && r.deck);
    if (!rows.length) continue;

    const entries = await mapLimit(rows, 3, async (r) => {
      const listUrl = r.list ? `https://limitlesstcg.com${r.list}` : null;
      return {
        deckSlug: await limitlessSlug(r.deck, listUrl, state),
        date: ev.date,
        tournamentNameZh: ev.name,
        tournamentNameEn: ev.name,
        region: limitlessRegion(ev.name, ev.country),
        player: r.player,
        placement: r.rank,
        standingsUrl: url,
        decklistUrl: listUrl,
      };
    });
    // 同一賽事每次重抓整份覆蓋（賽事剛結束時卡表可能還沒公布完整）
    const before = synced.length;
    for (let i = synced.length - 1; i >= 0; i--) if (synced[i].standingsUrl === url) synced.splice(i, 1);
    synced.push(...entries);
    added += synced.length - before;
    console.log(`  Limitless ${ev.id} ${ev.date} ${ev.name}: ${entries.length} 筆`);
  }
  return added;
}

// ---------------------------------------------------------------- 奶爸工作室

const CL_CITY_PREF = { 横浜: "神奈川", 千葉: "千葉", 大阪: "大阪", 京都: "京都", 福岡: "福岡", 愛知: "愛知", 名古屋: "愛知", 札幌: "北海道", 仙台: "宮城", 東京: "東京", 神戸: "兵庫", 広島: "広島" };

function parsePtcgtwPage(html) {
  return [...html.matchAll(/<article class="deck-card[^"]*">([\s\S]*?)<\/article>/g)].map(([, a]) => {
    const images = decode(a.match(/data-images="([^"]*)"/)?.[1] || "[]");
    return {
      code: a.match(/data-ptcgtw="([^"]+)"/)?.[1],
      date: a.match(/<div class="deck-meta">\s*<span>([\d-]+)<\/span>/)?.[1],
      title: stripTags(a.match(/<h2 class="deck-title">([\s\S]*?)<\/h2>/)?.[1] || ""),
      label: stripTags(a.match(/<p class="deck-name">([\s\S]*?)<\/p>/)?.[1] || ""),
      content: stripTags(a.match(/<p class="deck-content">([\s\S]*?)<\/p>/)?.[1] || ""),
      source: a.match(/<a href="([^"]+)"[^>]*>來源<\/a>/)?.[1] || null,
      deckId: images.match(/deckID\/([A-Za-z0-9]{6}-[A-Za-z0-9]{6}-[A-Za-z0-9]{6})/)?.[1] || null,
    };
  });
}

const EXCLUDE = /シニア|ジュニア|スクランブル|中止|兒童組|少年組|Junior|Senior/i;

/** 回傳 { tournament, region, placement, isCityLeagueBracket } 或 null（不收錄的貼文類型） */
function describePtcgtw(e) {
  if (EXCLUDE.test(e.title) || EXCLUDE.test(e.label)) return null;

  // [CL] 2026-11-03 城市聯盟賽2027 S1 公開組 - 第16名（官方公開卡表，無牌組名）
  const cl = e.label.match(/^\[CL\].*?城市聯盟賽(\d{4})\s*(S\d+)\s*公開組\s*-\s*第(\d+)名/);
  if (cl) {
    const store = e.content
      .replace(/^\d{4}-\d{2}-\d{2}\s*/, "")
      .replace(/\s*共\s*\d+\s*人.*$/s, "")
      .trim();
    return {
      tournament: `CityLeague${cl[1]} ${cl[2]}${store ? ` ${store}` : ""}`,
      region: "日本",
      placement: Number(cl[3]),
      bracket: true,
    };
  }
  if (/^\[CL\]/.test(e.label)) return null;

  let placement = null;
  if (/^(冠軍|優勝)/.test(e.label)) placement = 1;
  else if (/^(亞軍|準優勝)/.test(e.label)) placement = 2;
  else if (/^【(?:冠軍|優勝)】/.test(e.label)) placement = 1;
  else if (/^【(?:亞軍|準優勝)】/.test(e.label)) placement = 2;
  else {
    const rank = e.label.match(/^【第?(\d+)\s*(?:名|位)】/);
    if (rank) placement = Number(rank[1]);
  }

  const champ = e.title.match(/チャンピオンズリーグ\s*(\d{4})\s*([^\s【｜|]+)/);
  if (champ) {
    const pref = CL_CITY_PREF[champ[2]];
    return { tournament: `CL${champ[1]}${champ[2]}`, region: pref ? `日本・${pref}` : "日本", placement };
  }
  if (/シティリーグ/.test(e.title)) return { tournament: "シティリーグ", region: "日本", placement };
  if (/ジムバトル/.test(e.title)) return { tournament: "ジムバトル", region: "日本", placement };
  if (/トレーナーズリーグ/.test(e.title)) return { tournament: "トレーナーズリーグ", region: "日本", placement };
  return null;
}

async function loadDeck(code) {
  const text = await fetchText("https://ptcgtw.shop/index_function/api/23_01_load_deck_ptcgtw_api.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
  const json = JSON.parse(text);
  if (!json.success && !json.deck) throw new Error(`deck ${code}: ${json.message}`);
  return json.deck || [];
}

const SHOP_NAME = /店|ショップ|shop|トレカ|カード|card|BOOKOFF|ブックオフ|TSUTAYA|ゲーム|ホビー|hobby|公式|運営|大会/i;
function cleanPlayer(name) {
  const n = String(name || "")
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")
    .trim();
  if (!n || SHOP_NAME.test(n)) return "無";
  return n;
}

/** 選手名稱：X 貼文原文中的優勝者，自己發的文就用帳號顯示名稱；店家貼文找不到名字就「無」 */
async function tweetPlayer(sourceUrl) {
  const id = sourceUrl?.match(/(?:x|twitter)\.com\/[^/]+\/status\/(\d+)/)?.[1];
  if (!id) return "無";
  try {
    const t = JSON.parse(await fetchText(`https://cdn.syndication.twimg.com/tweet-result?id=${id}&token=a`, {}, 2));
    const text = t.text || "";
    const winner = text.match(/(?:優勝者?|1位|１位)\s*[:：]?\s*([^\s\n、,，:：]{1,20}?)\s*(?:さん|様|選手|先生|氏)/);
    if (winner) return cleanPlayer(winner[1]);
    if (/大会結果|結果報告|参加者|ご参加/.test(text)) return "無";
    return cleanPlayer(t.user?.name);
  } catch {
    return "無";
  }
}

async function syncPtcgtw(staticText, synced, state) {
  // 分類規則更新過：清掉略過清單，從頭重新檢查一次
  const rescan = state.classifierVersion !== CLASSIFIER_VERSION;
  if (rescan) {
    console.log(`  分類規則版本 ${state.classifierVersion ?? 1} → ${CLASSIFIER_VERSION}，重新檢查略過的卡表`);
    state.skippedCodes = {};
  }
  const known = new Set([
    ...[...staticText.matchAll(/ptcgtw\.shop\/\?s=([A-Z0-9]+)/g)].map((m) => m[1]),
    ...synced.map((r) => r.decklistUrl?.match(/\?s=([A-Z0-9]+)/)?.[1]).filter(Boolean),
    ...Object.keys(state.skippedCodes),
  ]);
  const newest = synced
    .filter((r) => r.decklistUrl?.includes("ptcgtw.shop"))
    .map((r) => r.date)
    .sort()
    .pop();
  const stopDate = !rescan && newest && daysBefore(newest, PTCGTW_LOOKBACK_DAYS) > PTCGTW_CUTOFF ? daysBefore(newest, PTCGTW_LOOKBACK_DAYS) : PTCGTW_CUTOFF;
  console.log(`  奶爸工作室：抓到 ${stopDate} 為止`);

  const candidates = [];
  for (let page = 1; page <= PTCGTW_MAX_PAGES; page++) {
    const items = parsePtcgtwPage(await fetchText(`https://www.ptcgtw.shop/DJ?mode=JP&page=${page}`));
    if (!items.length) break;
    for (const it of items) {
      if (!it.code || !it.date || it.date < stopDate || known.has(it.code)) continue;
      known.add(it.code);
      candidates.push(it);
    }
    if (items.every((it) => it.date && it.date < stopDate)) break;
    if (page % 20 === 0) console.log(`    第 ${page} 頁（${items.at(-1)?.date}），候選 ${candidates.length}`);
  }

  let added = 0;
  let skipped = 0;
  let failed = 0;
  await mapLimit(candidates, CONCURRENCY, async (it) => {
    const desc = describePtcgtw(it);
    if (!desc) {
      state.skippedCodes[it.code] = it.date;
      skipped++;
      return;
    }
    let deck;
    try {
      deck = await loadDeck(it.code);
    } catch (err) {
      failed++; // 下次再試
      return;
    }
    const slug = classifyDeck(deck);
    if (!slug) {
      state.skippedCodes[it.code] = it.date;
      skipped++;
      return;
    }
    const player = desc.bracket ? "無" : await tweetPlayer(it.source);
    synced.push({
      deckSlug: slug,
      date: it.date,
      tournamentNameZh: desc.tournament,
      tournamentNameEn: desc.tournament,
      region: desc.region,
      player,
      placement: desc.placement,
      standingsUrl:
        desc.bracket && it.deckId
          ? `https://www.pokemon-card.com/deck/confirm.html/deckID/${it.deckId}`
          : it.source || `https://ptcgtw.shop/?s=${it.code}`,
      decklistUrl: `https://ptcgtw.shop/?s=${it.code}`,
    });
    added++;
  });
  console.log(`  奶爸工作室：候選 ${candidates.length}，新增 ${added}，略過 ${skipped}，失敗待重試 ${failed}`);
  state.classifierVersion = CLASSIFIER_VERSION;
  return added;
}

// ---------------------------------------------------------------- main

async function main() {
  const staticText = fs.readFileSync(STATIC_FILE, "utf8");
  const synced = readJson(OUT_FILE, []);
  const state = { skippedCodes: {}, listSlugs: {}, ...readJson(STATE_FILE, {}) };
  if (state.classifierVersion === undefined) state.classifierVersion = 1;

  console.log("同步 Limitless…");
  let limitless = 0;
  try {
    limitless = await syncLimitless(staticText, synced, state);
  } catch (err) {
    console.error("Limitless 同步失敗：", err.message);
  }

  console.log("同步奶爸工作室…");
  let ptcgtw = 0;
  try {
    ptcgtw = await syncPtcgtw(staticText, synced, state);
  } catch (err) {
    console.error("奶爸工作室同步失敗：", err.message);
  }

  synced.sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      a.standingsUrl.localeCompare(b.standingsUrl) ||
      (a.placement ?? 999) - (b.placement ?? 999),
  );
  // 略過清單只保留近 60 天，避免檔案無限長大
  const keepAfter = daysBefore(new Date().toISOString().slice(0, 10), 60);
  for (const [code, date] of Object.entries(state.skippedCodes)) if (date < keepAfter) delete state.skippedCodes[code];

  fs.writeFileSync(OUT_FILE, JSON.stringify(synced, null, 2) + "\n");
  fs.writeFileSync(
    STATE_FILE,
    JSON.stringify(
      {
        classifierVersion: state.classifierVersion,
        skippedCodes: Object.fromEntries(Object.entries(state.skippedCodes).sort()),
        listSlugs: state.listSlugs,
      },
      null,
      1,
    ) + "\n",
  );
  console.log(`完成：Limitless 變動 ${limitless}、奶爸新增 ${ptcgtw}，共 ${synced.length} 筆自動同步資料`);
}

export { cleanPlayer, parsePtcgtwPage, describePtcgtw, parseLimitlessIndex };

if (path.resolve(process.argv[1] || "") === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
