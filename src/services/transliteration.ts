// A place's name in the interface's own script
//
// A name is stored as its people say it, in Latin letters. A reader of Chinese reads a foreign name by its sound, a
// syllable to a character or two, the way an atlas writes it. The stored name is never touched: a save keeps what its
// author made, and a rename still compares one stored string against another.

/** A whole syllable as an atlas writes it: an initial with its vowel, and a nasal or a liquid closing it */
const SYLLABLES: Record<string, string> = {
  ba: "巴",
  be: "贝",
  bi: "比",
  bo: "博",
  bu: "布",
  ban: "班",
  ben: "本",
  bin: "宾",
  bon: "邦",
  bun: "本",
  pa: "帕",
  pe: "佩",
  pi: "皮",
  po: "波",
  pu: "普",
  pan: "潘",
  pen: "彭",
  pin: "平",
  pon: "蓬",
  pun: "蓬",
  ma: "马",
  me: "梅",
  mi: "米",
  mo: "莫",
  mu: "穆",
  man: "曼",
  men: "门",
  min: "明",
  mon: "蒙",
  mun: "蒙",
  fa: "法",
  fe: "费",
  fi: "菲",
  fo: "福",
  fu: "富",
  fan: "凡",
  fen: "芬",
  fin: "芬",
  fon: "丰",
  fun: "丰",
  va: "瓦",
  ve: "韦",
  vi: "维",
  vo: "沃",
  vu: "武",
  van: "万",
  ven: "文",
  vin: "温",
  von: "冯",
  vun: "冯",
  wa: "瓦",
  we: "韦",
  wi: "维",
  wo: "沃",
  wu: "伍",
  wan: "万",
  wen: "文",
  win: "温",
  won: "翁",
  wun: "文",
  da: "达",
  de: "德",
  di: "迪",
  do: "多",
  du: "杜",
  dan: "丹",
  den: "登",
  din: "丁",
  don: "东",
  dun: "敦",
  ta: "塔",
  te: "特",
  ti: "蒂",
  to: "托",
  tu: "图",
  tan: "坦",
  ten: "滕",
  tin: "廷",
  ton: "通",
  tun: "通",
  na: "纳",
  ne: "内",
  ni: "尼",
  no: "诺",
  nu: "努",
  nan: "南",
  nen: "嫩",
  nin: "宁",
  non: "农",
  nun: "嫩",
  la: "拉",
  le: "莱",
  li: "利",
  lo: "洛",
  lu: "卢",
  ly: "利",
  lan: "兰",
  len: "伦",
  lin: "林",
  lon: "隆",
  lun: "伦",
  ra: "拉",
  re: "雷",
  ri: "里",
  ro: "罗",
  ru: "鲁",
  ry: "里",
  ran: "兰",
  ren: "伦",
  rin: "林",
  ron: "龙",
  run: "伦",
  ga: "加",
  ge: "格",
  gi: "吉",
  go: "戈",
  gu: "古",
  gan: "甘",
  gen: "根",
  gin: "金",
  gon: "贡",
  gun: "贡",
  ka: "卡",
  ke: "克",
  ki: "基",
  ko: "科",
  ku: "库",
  kan: "坎",
  ken: "肯",
  kin: "金",
  kon: "孔",
  kun: "昆",
  ca: "卡",
  ce: "塞",
  ci: "西",
  co: "科",
  cu: "库",
  can: "坎",
  cen: "森",
  cin: "辛",
  con: "孔",
  cun: "昆",
  ha: "哈",
  he: "赫",
  hi: "希",
  ho: "霍",
  hu: "胡",
  han: "汉",
  hen: "亨",
  hin: "欣",
  hon: "洪",
  hun: "洪",
  ja: "贾",
  je: "杰",
  ji: "吉",
  jo: "乔",
  ju: "朱",
  jan: "詹",
  jen: "珍",
  jin: "金",
  jon: "琼",
  jun: "琼",
  xa: "萨",
  xe: "塞",
  xi: "西",
  xo: "索",
  xu: "苏",
  xan: "桑",
  xen: "森",
  xin: "辛",
  xon: "松",
  xun: "松",
  za: "扎",
  ze: "泽",
  zi: "齐",
  zo: "佐",
  zu: "祖",
  zan: "赞",
  zen: "曾",
  zin: "津",
  zon: "宗",
  zun: "尊",
  sa: "萨",
  se: "塞",
  si: "西",
  so: "索",
  su: "苏",
  san: "桑",
  sen: "森",
  sin: "辛",
  son: "松",
  sun: "松",
  ya: "亚",
  ye: "耶",
  yi: "伊",
  yo: "约",
  yu: "尤",
  yan: "扬",
  yen: "延",
  yin: "因",
  yon: "永",
  yun: "云",
  cha: "查",
  che: "切",
  chi: "奇",
  cho: "乔",
  chu: "丘",
  chan: "钱",
  chen: "陈",
  chin: "钦",
  chon: "琼",
  sha: "沙",
  she: "谢",
  shi: "希",
  sho: "肖",
  shu: "舒",
  shan: "尚",
  shen: "申",
  shin: "欣",
  shon: "雄",
  tha: "塔",
  the: "塞",
  thi: "西",
  tho: "索",
  thu: "苏",
  pha: "法",
  phe: "费",
  phi: "菲",
  pho: "福",
  phu: "富",
  kha: "哈",
  khe: "赫",
  khi: "希",
  kho: "霍",
  khu: "胡",
  gha: "加",
  ghe: "格",
  ghi: "吉",
  gho: "戈",
  ghu: "古",
  bra: "布拉",
  bre: "布雷",
  bri: "布里",
  bro: "布罗",
  bru: "布鲁",
  dra: "德拉",
  dre: "德雷",
  dri: "德里",
  dro: "德罗",
  dru: "德鲁",
  tra: "特拉",
  tre: "特雷",
  tri: "特里",
  tro: "特罗",
  tru: "特鲁",
  kra: "克拉",
  kre: "克雷",
  kri: "克里",
  kro: "克罗",
  kru: "克鲁",
  gra: "格拉",
  gre: "格雷",
  gri: "格里",
  gro: "格罗",
  gru: "格鲁",
  pra: "普拉",
  pre: "普雷",
  pri: "普里",
  pro: "普罗",
  pru: "普鲁",
  fla: "弗拉",
  fle: "弗莱",
  fli: "弗利",
  flo: "弗洛",
  flu: "弗卢",
  fra: "弗拉",
  fre: "弗雷",
  fri: "弗里",
  fro: "弗罗",
  fru: "弗鲁",
  gla: "格拉",
  gle: "格莱",
  gli: "格利",
  glo: "格洛",
  glu: "格卢",
  kla: "克拉",
  kle: "克莱",
  kli: "克利",
  klo: "克洛",
  klu: "克卢",
  sla: "斯拉",
  sle: "斯莱",
  sli: "斯利",
  slo: "斯洛",
  slu: "斯卢",
  spa: "斯帕",
  spe: "斯佩",
  spi: "斯皮",
  spo: "斯波",
  spu: "斯普",
  sta: "斯塔",
  ste: "斯特",
  sti: "斯蒂",
  sto: "斯托",
  stu: "斯图",
  ska: "斯卡",
  ske: "斯凯",
  ski: "斯基",
  sko: "斯科",
  sku: "斯库",
  stra: "斯特拉",
  stre: "斯特雷",
  stri: "斯特里",
  stro: "斯特罗",
  stru: "斯特鲁"
};

/** An initial as an atlas writes it when no vowel of its own follows */
const INITIALS: Record<string, string> = {
  ch: "奇",
  sh: "什",
  th: "斯",
  ph: "菲",
  kh: "赫",
  gh: "格",
  zh: "什",
  ts: "茨",
  tz: "茨",
  cz: "奇",
  sz: "什",
  rz: "日",
  dz: "兹",
  dj: "吉",
  nj: "尼",
  lj: "利",
  b: "布",
  c: "克",
  d: "德",
  f: "夫",
  g: "格",
  h: "赫",
  j: "杰",
  k: "克",
  l: "勒",
  m: "姆",
  n: "恩",
  p: "普",
  q: "克",
  r: "尔",
  s: "斯",
  t: "特",
  v: "夫",
  w: "夫",
  x: "克斯",
  y: "伊",
  z: "兹"
};

/** A vowel run, or a run of them said together */
const NUCLEI: Record<string, string> = {
  a: "阿",
  e: "埃",
  i: "伊",
  o: "奥",
  u: "乌",
  y: "伊",
  ai: "艾",
  au: "奥",
  ay: "艾",
  ea: "亚",
  ee: "埃",
  ei: "埃",
  eu: "欧",
  ew: "尤",
  ia: "亚",
  ie: "耶",
  io: "约",
  iu: "尤",
  oa: "奥",
  oe: "厄",
  oi: "瓦",
  ou: "欧",
  ow: "奥",
  ua: "瓦",
  ue: "韦",
  ui: "维",
  uo: "沃",
  uy: "维",
  ae: "埃",
  an: "安",
  en: "恩",
  in: "因",
  on: "昂",
  un: "温",
  am: "阿姆",
  em: "埃姆",
  im: "伊姆",
  om: "奥姆",
  um: "乌姆"
};

/** What closes a syllable after its vowel */
const CODAS: Record<string, string> = {
  ng: "恩",
  nk: "恩克",
  nd: "恩德",
  nt: "恩特",
  ns: "恩斯",
  nc: "恩克",
  n: "恩",
  m: "姆",
  r: "尔",
  l: "勒",
  s: "斯",
  k: "克",
  t: "特",
  d: "德",
  g: "格",
  p: "普",
  b: "布",
  c: "克",
  f: "夫",
  v: "夫",
  x: "克斯",
  z: "兹",
  j: "日",
  h: "赫",
  w: "夫"
};

/** A consonant run a syllable may open with whole; any other run gives the next syllable its last consonant */
const CLUSTERS = new Set([
  "ch",
  "sh",
  "th",
  "ph",
  "kh",
  "gh",
  "zh",
  "ts",
  "tz",
  "cz",
  "sz",
  "rz",
  "dz",
  "dj",
  "nj",
  "lj",
  "br",
  "bl",
  "dr",
  "dl",
  "tr",
  "kr",
  "kl",
  "gr",
  "gl",
  "pr",
  "pl",
  "fr",
  "fl",
  "vr",
  "vl",
  "sl",
  "sm",
  "sn",
  "sp",
  "st",
  "sk",
  "sv",
  "sw",
  "str",
  "sch",
  "spr",
  "skr"
]);

const VOWEL = "aeiouy";

/** A letter as an atlas writes it, lower-cased */
function fold(letter: string): string {
  return letter
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ł/gi, "l")
    .replace(/ø/gi, "o")
    .replace(/đ/gi, "d")
    .replace(/ð/gi, "d")
    .replace(/þ/gi, "th")
    .replace(/ß/g, "ss")
    .replace(/æ/gi, "ae")
    .replace(/œ/gi, "oe")
    .replace(/ı/g, "i")
    .toLowerCase();
}

/** One syllable: what opens it, what sounds in its middle, what closes it */
interface Syllable {
  onset: string;
  nucleus: string;
  coda: string;
}

/** A word split into the syllables it is said by: a single consonant between vowels opens the next one, a run of
 * them splits, one that ends the word closes the syllable before */
function syllabify(word: string): Syllable[] {
  const letters = [...word].map(fold).join("");
  const syllables: Syllable[] = [];
  let at = 0;

  while (at < letters.length) {
    let onset = "";
    while (at < letters.length && !VOWEL.includes(letters[at])) onset += letters[at++];

    if (at >= letters.length) {
      const last = syllables.at(-1);
      if (last) last.coda += onset;
      else if (onset) syllables.push({ onset: "", nucleus: "", coda: onset });
      break;
    }

    let nucleus = "";
    while (at < letters.length && VOWEL.includes(letters[at])) nucleus += letters[at++];

    const closing = onset.length > 1 && !CLUSTERS.has(onset.slice(0, 2)) ? onset.slice(0, -1) : "";
    if (closing) {
      const last = syllables.at(-1);
      if (last) last.coda += closing;
    }
    const opening = onset.slice(closing.length);

    // the vowel after the last consonant of a word is often silent, as the e of Angshire
    if (at >= letters.length && nucleus === "e" && opening && opening !== "l" && opening !== "r") continue;
    syllables.push({ onset: opening, nucleus, coda: "" });
  }

  return syllables.filter(syllable => syllable.nucleus || syllable.coda);
}

/** A consonant run read as the sounds it closes a syllable with */
function closingOf(run: string): string {
  let said = "";
  for (let at = 0; at < run.length; at++) {
    const pair = CODAS[run.slice(at, at + 2)];
    if (pair) {
      said += pair;
      at++;
    } else said += CODAS[run[at]] ?? "";
  }
  return said;
}

/** One syllable as characters: the longest reading the table has, its coda after it */
function say({ onset, nucleus, coda }: Syllable): string {
  if (!nucleus) return closingOf(onset + coda);
  const vowels = nucleus.replace(/(.)\1+/g, "$1"); // a doubled vowel sounds once
  const withCoda = SYLLABLES[`${onset}${vowels}${coda.slice(0, 1)}`];
  if (withCoda && coda.length <= 1) return withCoda;

  const whole = SYLLABLES[`${onset}${vowels}`] ?? SYLLABLES[`${onset}${NUCLEI[vowels] ? vowels : vowels[0]}`];
  if (whole) return whole + closingOf(coda);

  const initial = INITIALS[onset.slice(0, 2)] ?? INITIALS[onset[0]] ?? "";
  const rest = INITIALS[onset.slice(0, 2)] ? onset.slice(2) : onset.slice(1);
  const middle = NUCLEI[vowels] ?? NUCLEI[vowels[0]] ?? "阿";
  return initial + middle + closingOf(rest + coda);
}

/** A word as an atlas of a script of its own reads it */
function readWord(word: string): string {
  return syllabify(word).map(say).join("");
}

/** A name as an atlas of the interface's script writes it. A name already in another script stays as it is */
export function transliterate(name: string): string {
  if (!name) return "";
  if (!/^[\p{Script=Latin}\p{N}\s'’\-.,]+$/u.test(name)) return name;
  return name
    .split(/([\s'’\-.,]+)/)
    .map(part => (/^[\s'’\-.,]+$/.test(part) ? "·" : readWord(part)))
    .filter(part => part && part !== "·")
    .join("·");
}
