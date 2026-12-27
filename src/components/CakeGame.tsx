"use client";

import { useEffect, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { CloudPuppy } from "@/components/CloudPuppy";
import { GameGuide } from "@/components/GameGuide";
import { SurahGate } from "@/components/SurahGate";
import { EarnSheet, TokenBar } from "@/components/EarnSheet";
import { useLocale } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/data/prophets";

const KEY = "belajarngaji:v2:kue";
const FROST = ["#FF8FBF", "#7EC8F7", "#FFD66E", "#B18CFF", "#3FBFB2", "#FFF6EC", "#FF6B6B", "#8CE8C3"];
type TopId = "stroberi" | "ceri" | "krim" | "lilin" | "bunga" | "cokelat";
const TOPS: { id: TopId; name: LocalizedText }[] = [
  { id: "stroberi", name: { id: "Stroberi", en: "Strawberry", ja: "いちご" } },
  { id: "ceri", name: { id: "Ceri", en: "Cherry", ja: "さくらんぼ" } },
  { id: "krim", name: { id: "Krim Putar", en: "Whipped Cream", ja: "ホイップクリーム" } },
  { id: "lilin", name: { id: "Lilin", en: "Candle", ja: "ろうそく" } },
  { id: "bunga", name: { id: "Bunga Gula", en: "Sugar Flower", ja: "お砂糖のお花" } },
  { id: "cokelat", name: { id: "Bola Cokelat", en: "Chocolate Ball", ja: "チョコボール" } },
];

type HintKey = "start" | "noTokens" | "frostDone" | "drizzleAlready" | "drizzleDone" | "missCake" | "topDone" | "earned" | "newCake" | "saved" | "restored" | "albumNeedTokens";

const T = {
  id: {
    title: "Dekorasi Kue",
    subtitle: "Jawab soal dulu untuk dapat token, lalu hias kue lapis impianmu!",
    cakeAria: "Kue lapis untuk dihias",
    photoText: "Masya Allah, kuenya cantik sekali!",
    tabs: { frost: "Warna Krim", top: "Topping", drizzle: "Siram Cokelat" } satisfies Record<"frost" | "top" | "drizzle", string>,
    frostAria: (hex: string) => `Krim ${hex}`,
    drizzleText: "Ketuk lapisan kue untuk menyiram cokelat leleh di atasnya (1 token per lapisan).",
    photoBtn: "Foto Kueku",
    newBtn: "Kue Baru",
    saveBtn: "📸 Simpan ke Album Kueku",
    albumTitle: "📸 Album Kueku",
    albumEmpty: "Belum ada foto kue. Hias kuemu, lalu simpan fotonya di sini!",
    albumHint: "Ketuk foto untuk membuat kue itu lagi. Token berpindah dengan adil — hiasan lebih kembali jadi token, hiasan kurang memakai token.",
    photoLabel: (n: number) => `Foto kue ${n}`,
    deletePhoto: "Hapus foto ini",
    tokenUnit: "Token",
    earnLabel: "Jawab untuk dapat Token",
    rewardLabel: "+1 Token Bintang",
    hints: {
      start: "Pilih krim di bawah, lalu ketuk lapisan kue untuk mewarnainya!",
      noTokens: "Tokennya habis — jawab soal dulu yuk untuk dapat token!",
      frostDone: "Cantik! Lapisan kuenya berubah warna.",
      drizzleAlready: "Lapisan itu sudah ada siraman cokelatnya.",
      drizzleDone: "Nyam! Siraman cokelat ditambahkan.",
      missCake: "Ups, itu di luar kue! Ketuk di badan lapisannya ya untuk menaruh topping.",
      topDone: "Topping terpasang! Kuenya makin cantik.",
      earned: "Token didapat! Yuk hias kuenya.",
      newCake: "Kue baru! Yuk hias lagi dari awal.",
      saved: "Tersimpan di Album Kueku! 📸",
      restored: "Kue dari fotomu dibuat lagi! 🍰",
      albumNeedTokens: "Kue di foto itu butuh token lebih banyak — jawab soal dulu yuk!",
    } satisfies Record<HintKey, string>,
  },
  en: {
    title: "Decorate a Cake",
    subtitle: "Answer questions to get tokens, then decorate your dream layer cake!",
    cakeAria: "Layer cake to decorate",
    photoText: "Masha Allah, your cake is so pretty!",
    tabs: { frost: "Frosting Color", top: "Toppings", drizzle: "Chocolate Drizzle" } satisfies Record<"frost" | "top" | "drizzle", string>,
    frostAria: (hex: string) => `Frosting ${hex}`,
    drizzleText: "Tap a cake layer to pour melted chocolate on it (1 token per layer).",
    photoBtn: "Photo of My Cake",
    newBtn: "New Cake",
    saveBtn: "📸 Save to My Cake Album",
    albumTitle: "📸 My Cake Album",
    albumEmpty: "No cake photos yet. Decorate your cake, then save its photo here!",
    albumHint: "Tap a photo to make that cake again. Tokens move fairly — extra decorations come back as tokens, missing ones use tokens.",
    photoLabel: (n: number) => `Cake photo ${n}`,
    deletePhoto: "Delete this photo",
    tokenUnit: "Token",
    earnLabel: "Answer to get a Token",
    rewardLabel: "+1 Star Token",
    hints: {
      start: "Pick frosting below, then tap a cake layer to color it!",
      noTokens: "Out of tokens — answer a question to get more tokens!",
      frostDone: "Pretty! The cake layer changed color.",
      drizzleAlready: "That layer already has chocolate drizzle.",
      drizzleDone: "Yum! Chocolate drizzle added.",
      missCake: "Oops, that's outside the cake! Tap on a layer to place the topping.",
      topDone: "Topping placed! The cake is getting prettier.",
      earned: "You got a token! Let's decorate the cake.",
      newCake: "New cake! Let's decorate from the start.",
      saved: "Saved to My Cake Album! 📸",
      restored: "Your cake from the photo is back! 🍰",
      albumNeedTokens: "That photo cake needs more tokens — answer questions first!",
    } satisfies Record<HintKey, string>,
  },
  ja: {
    title: "ケーキかざり",
    subtitle: "もんだいに答えてトークンをもらい、夢の重ねケーキをかざろう！",
    cakeAria: "かざる重ねケーキ",
    photoText: "マシャアッラー、とってもかわいいケーキ！",
    tabs: { frost: "クリームの色", top: "トッピング", drizzle: "チョコがけ" } satisfies Record<"frost" | "top" | "drizzle", string>,
    frostAria: (hex: string) => `クリーム ${hex}`,
    drizzleText: "ケーキの段をタップしてチョコをかけよう（1段1トークン）。",
    photoBtn: "ケーキの写真",
    newBtn: "新しいケーキ",
    saveBtn: "📸 ケーキアルバムに保存",
    albumTitle: "📸 わたしのケーキアルバム",
    albumEmpty: "まだケーキの写真がないよ。ケーキをかざって、写真をここに保存しよう！",
    albumHint: "写真をタップすると、そのケーキをまた作れるよ。トークンは公平に動くよ — あまったかざりはトークンにもどり、足りない分はトークンを使うよ。",
    photoLabel: (n: number) => `ケーキの写真 ${n}`,
    deletePhoto: "この写真を消す",
    tokenUnit: "トークン",
    earnLabel: "答えてトークンゲット",
    rewardLabel: "+1 星トークン",
    hints: {
      start: "下からクリームをえらんで、ケーキの段をタップしてぬろう！",
      noTokens: "トークンがないよ — もんだいに答えてトークンをもらおう！",
      frostDone: "かわいい！ケーキの段の色が変わったよ。",
      drizzleAlready: "その段はもうチョコがかかっているよ。",
      drizzleDone: "おいしそう！チョコをかけたよ。",
      missCake: "おっと、ケーキの外だよ！段をタップしてトッピングを置いてね。",
      topDone: "トッピングを置いたよ！ケーキがもっときれいに。",
      earned: "トークンゲット！ケーキをかざろう。",
      newCake: "新しいケーキ！はじめからかざろう。",
      saved: "ケーキアルバムに保存したよ！📸",
      restored: "写真のケーキがもどってきたよ！🍰",
      albumNeedTokens: "その写真のケーキはトークンがもっといるよ — まずもんだいに答えてね！",
    } satisfies Record<HintKey, string>,
  },
} as const;
interface Top { id: number; type: TopId; x: number; y: number }
type Arm = { kind: "frost"; color: string } | { kind: "top"; type: TopId } | { kind: "drizzle" } | null;

// layer geometry (svg coords): index 0 = bottom
const LAYERS = [
  { x: 80, y: 322, w: 240, h: 66 },
  { x: 105, y: 262, w: 190, h: 62 },
  { x: 130, y: 206, w: 140, h: 58 },
];

const DEFAULT_LAYERS = ["#FFF6EC", "#FFD3E8", "#BFE6FF"];
const ALBUM_KEY = "belajarngaji:v2:cake-album";
const ALBUM_MAX = 3;

interface CakeSnapshot { id: number; layers: string[]; drizzle: boolean[]; tops: Top[] }

/* What a cake is worth in tokens: 1 per recolored layer, drizzle and
   topping — exactly what decorating it from a fresh cake costs. Restoring
   a photo settles the difference, so photos can never mint free tokens. */
function cakeValue(c: { layers: string[]; drizzle: boolean[]; tops: Top[] }): number {
  return c.layers.filter((col, i) => col !== DEFAULT_LAYERS[i]).length
    + c.drizzle.filter(Boolean).length + c.tops.length;
}

function cleanSnapshot(sn: unknown): CakeSnapshot | null {
  if (!sn || typeof sn !== "object") return null;
  const o = sn as Partial<CakeSnapshot>;
  if (typeof o.id !== "number" || !Array.isArray(o.layers) || !Array.isArray(o.drizzle) || !Array.isArray(o.tops)) return null;
  const topIds = TOPS.map((x) => x.id) as string[];
  return {
    id: o.id,
    layers: DEFAULT_LAYERS.map((d, i) => (typeof o.layers![i] === "string" ? o.layers![i] : d)),
    drizzle: [0, 1, 2].map((i) => o.drizzle![i] === true),
    tops: o.tops.filter((tp): tp is Top => !!tp && topIds.includes(tp.type)
      && Number.isFinite(tp.x) && Number.isFinite(tp.y)).slice(0, 60)
      .map((tp, i) => ({ id: i + 1, type: tp.type, x: tp.x, y: tp.y })),
  };
}

/* Tiny album preview reusing the real layer/topping art. */
function CakePreview({ sn }: { sn: CakeSnapshot }) {
  return (
    <svg viewBox="60 180 280 240" className="block h-auto w-full" aria-hidden="true">
      <rect x="60" y="180" width="280" height="240" fill="#FFF3E2" />
      <ellipse cx="200" cy="404" rx="148" ry="17" fill="#BFE6FF" stroke="#7EC8F7" strokeWidth="3" />
      {LAYERS.map((L, i) => (
        <g key={i}>
          <rect x={L.x} y={L.y} width={L.w} height={L.h} rx="13" fill={sn.layers[i]} stroke="rgba(120,80,40,0.18)" strokeWidth="2" />
          {sn.drizzle[i] && <rect x={L.x + 3} y={L.y + 3} width={L.w - 6} height="12" rx="6" fill="#8A5A33" opacity="0.92" />}
        </g>
      ))}
      {sn.tops.map((tp) => (<g key={tp.id} transform={`translate(${tp.x} ${tp.y}) scale(1.6)`}><ToppingArt type={tp.type} /></g>))}
    </svg>
  );
}

function ToppingArt({ type }: { type: TopId }) {
  switch (type) {
    case "stroberi":
      return (<g><path d="M0,10 C-11,2 -12,-10 -4,-13 C0,-14 0,-14 4,-13 C12,-10 11,2 0,10Z" fill="#FF4757" stroke="#D63050" strokeWidth="1.6" /><path d="M-6,-12 Q0,-18 6,-12 Q0,-9 -6,-12Z" fill="#2FBF71" /><circle cx="-4" cy="-4" r="1.2" fill="#FFE3EA" /><circle cx="4" cy="0" r="1.2" fill="#FFE3EA" /><circle cx="0" cy="4" r="1.2" fill="#FFE3EA" /></g>);
    case "ceri":
      return (<g><path d="M2,-4 Q6,-14 13,-16" fill="none" stroke="#2FBF71" strokeWidth="2.4" /><circle cx="0" cy="4" r="9" fill="#E8324A" /><circle cx="-3" cy="1" r="3" fill="#FF8FA3" /></g>);
    case "krim":
      return (<g><path d="M-11,8 Q-13,-2 -5,-4 Q-8,-12 0,-13 Q8,-12 5,-4 Q13,-2 11,8 Q0,12 -11,8Z" fill="#FFFFFF" stroke="#E8DFF2" strokeWidth="1.6" /><circle cx="0" cy="-14" r="3" fill="#FF8FBF" /></g>);
    case "lilin":
      return (<g><rect x="-4" y="-6" width="8" height="18" rx="3" fill="#7EC8F7" /><path d="M-4,-1 h8 M-4,4 h8" stroke="#fff" strokeWidth="2" /><path d="M0,-18 C4,-12 4,-8 0,-6 C-4,-8 -4,-12 0,-18Z" fill="#FFB84D" /><circle cx="0" cy="-10" r="2" fill="#FFD66E" /></g>);
    case "bunga":
      return (<g>{[0, 72, 144, 216, 288].map((a) => (<ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 7} cy={Math.sin((a * Math.PI) / 180) * 7} rx="5.4" ry="4" fill="#FFB7D5" transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 7} ${Math.sin((a * Math.PI) / 180) * 7})`} />))}<circle r="4" fill="#FFD66E" /></g>);
    case "cokelat":
      return (<g><circle r="9" fill="#8A5A33" /><path d="M-6,-3 a9 9 0 0 1 8,-6" fill="none" stroke="#C89B6A" strokeWidth="2.4" strokeLinecap="round" /><circle cx="3" cy="3" r="1.4" fill="#5E3A1E" /><circle cx="-3" cy="5" r="1.4" fill="#5E3A1E" /></g>);
  }
}

export function CakeGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [tokens, setTokens] = useState(0);
  const [layers, setLayers] = useState<string[]>([...DEFAULT_LAYERS]);
  const [drizzle, setDrizzle] = useState<boolean[]>([false, false, false]);
  const [tops, setTops] = useState<Top[]>([]);
  const [tab, setTab] = useState<"frost" | "top" | "drizzle">("frost");
  const [arm, setArm] = useState<Arm>({ kind: "frost", color: FROST[0] });
  const [earnOpen, setEarnOpen] = useState(false);
  const [photo, setPhoto] = useState(false);
  const [hint, setHint] = useState<HintKey>("start");
  const [album, setAlbum] = useState<CakeSnapshot[] | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (Array.isArray(s.layers)) setLayers(s.layers);
        if (Array.isArray(s.drizzle)) setDrizzle(s.drizzle);
        if (Array.isArray(s.tops)) { setTops(s.tops); idRef.current = (s.tops.at(-1)?.id ?? 0) + 1; }
        if (typeof s.tokens === "number") setTokens(s.tokens);
      }
    } catch { /* fresh cake */ }
    try {
      const rawAlbum = localStorage.getItem(ALBUM_KEY);
      const parsed = rawAlbum ? (JSON.parse(rawAlbum) as unknown[]) : [];
      setAlbum(Array.isArray(parsed)
        ? parsed.map(cleanSnapshot).filter((sn): sn is CakeSnapshot => sn !== null).slice(0, ALBUM_MAX)
        : []);
    } catch { setAlbum([]); }
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ layers, drizzle, tops, tokens })); } catch { /* ignore */ }
  }, [layers, drizzle, tops, tokens]);
  useEffect(() => {
    if (album === null) return;
    try { localStorage.setItem(ALBUM_KEY, JSON.stringify(album)); } catch { /* ignore */ }
  }, [album]);

  const spend = (n: number): boolean => {
    if (tokens < n) { setEarnOpen(true); setHint("noTokens"); return false; }
    setTokens((v) => v - n); return true;
  };

  const tapLayer = (i: number) => {
    if (!arm) return;
    if (arm.kind === "frost") {
      if (!spend(1)) return;
      setLayers((ls) => ls.map((c, j) => (j === i ? arm.color : c)));
      setHint("frostDone");
    } else if (arm.kind === "drizzle") {
      if (drizzle[i]) { setHint("drizzleAlready"); return; }
      if (!spend(1)) return;
      setDrizzle((d) => d.map((v, j) => (j === i ? true : v)));
      setHint("drizzleDone");
    }
  };

  const tapCake = (e: React.PointerEvent) => {
    if (!arm || arm.kind !== "top" || !svgRef.current) return;
    const r = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 400;
    const y = ((e.clientY - r.top) / r.height) * 460;
    // Tapping ANYWHERE on a layer's full body places the topping on top of
    // THAT layer — no more hunting for a thin strip above it. A tap that
    // genuinely misses the cake always shows the hint (never silent).
    const li = LAYERS.findIndex((L) => y >= L.y && y <= L.y + L.h && x >= L.x && x <= L.x + L.w);
    if (li < 0) { setHint("missCake"); return; }
    if (!spend(1)) return;
    const L = LAYERS[li];
    setTops((ts) => [...ts, { id: idRef.current++, type: (arm as { type: TopId }).type, x: Math.max(L.x + 26, Math.min(L.x + L.w - 26, x)), y: Math.max(L.y + 16, Math.min(L.y + L.h - 8, y)) }]);
    setHint("topDone");
  };

  const saveSnapshot = () => {
    setAlbum((prev) => [{ id: Date.now(), layers: [...layers], drizzle: [...drizzle], tops: tops.map((tp) => ({ ...tp })) }, ...(prev ?? [])].slice(0, ALBUM_MAX));
    setHint("saved");
  };

  const loadSnapshot = (sn: CakeSnapshot) => {
    const diff = cakeValue(sn) - cakeValue({ layers, drizzle, tops });
    if (diff > tokens) { setEarnOpen(true); setHint("albumNeedTokens"); return; }
    setTokens((v) => v - diff);
    setLayers([...sn.layers]);
    setDrizzle([...sn.drizzle]);
    setTops(sn.tops.map((tp) => ({ ...tp })));
    idRef.current = (sn.tops.at(-1)?.id ?? 0) + 1;
    setPhoto(false);
    setHint("restored");
  };

  const takePhoto = () => {
    fireConfetti({ particleCount: 180, spread: 115, origin: { y: 0.45 }, colors: ["#FF8FBF", "#7EC8F7", "#FFD66E", "#ffffff"] });
    setPhoto(true);
  };

  return (
    <div className="flex flex-col gap-4">
      <GameGuide gameId="kue" title={{ id: "Dekorasi Kue", en: "Decorate a Cake", ja: "ケーキかざり" }} steps={[{ icon: "⭐", text: { id: "Jawab soal untuk dapat token", en: "Answer a question to get a token", ja: "もんだいに答えてトークンをもらおう" } }, { icon: "🍰", text: { id: "Pilih krim atau topping di bawah", en: "Pick frosting or a topping below", ja: "下からクリームやトッピングをえらぼう" } }, { icon: "👆", text: { id: "Ketuk lapisan kue untuk menghias", en: "Tap a cake layer to decorate it", ja: "ケーキの段をタップしてかざろう" } }]} />
      <SurahGate gameId="kue" />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0"><CloudPuppy size={64} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      <TokenBar balance={tokens} unit={t.tokenUnit} earnLabel={t.earnLabel} onEarnClick={() => setEarnOpen(true)} />

      <div className={`card-cloud overflow-hidden p-2 ${photo ? "ring-8 ring-white" : ""}`} onPointerUp={(e) => { if (svgRef.current && svgRef.current.contains(e.target as Node)) return; tapCake(e); }}>
        <div className="mx-auto w-full max-w-[430px]">
          <svg ref={svgRef} viewBox="0 0 400 460" className="block h-auto w-full select-none" role="application" aria-label={t.cakeAria} onPointerUp={tapCake}>
            <defs>
              <linearGradient id="patBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF3E2" /><stop offset="55%" stopColor="#EFF9FF" /><stop offset="100%" stopColor="#FFE9F4" /></linearGradient>
            </defs>
            <rect width="400" height="460" fill="url(#patBg)" />
            {/* awning */}
            {Array.from({ length: 8 }).map((_, i) => (<path key={i} d={`M${i * 50},0 h50 v26 a25 14 0 0 1 -50 0 Z`} fill={i % 2 ? "#FFB7D5" : "#FFFFFF"} stroke="#F3C6DA" strokeWidth="1.4" />))}
            <circle cx="52" cy="86" r="17" fill="#FFD66E" opacity="0.85" />
            <path d="M316,74 l2.6,6 6,2.6 -6,2.6 -2.6,6 -2.6,-6 -6,-2.6 6,-2.6Z" fill="#FFB7D5" className="sparkle" />
            {/* stand */}
            <ellipse cx="200" cy="404" rx="148" ry="17" fill="#BFE6FF" stroke="#7EC8F7" strokeWidth="3" />
            <path d="M186,388 h28 l6,14 h-40 Z" fill="#7EC8F7" />
            <rect x="120" y="384" width="160" height="8" rx="4" fill="#D6F0FF" />
            {/* layers */}
            {LAYERS.map((L, i) => (
              <g key={i} onClick={() => tapLayer(i)} className="cursor-pointer">
                <rect x={L.x} y={L.y} width={L.w} height={L.h} rx="13" fill={layers[i]} stroke="rgba(120,80,40,0.18)" strokeWidth="2" />
                <path d={`M${L.x},${L.y + 13} q10,13 20,0 q10,13 20,0 q10,13 20,0 q10,13 20,0 q10,13 20,0 ${L.w > 190 ? "q10,13 20,0 q10,13 20,0 q10,13 20,0 q10,13 20,0" : L.w > 150 ? "q10,13 20,0 q10,13 20,0 q10,13 20,0" : "q10,13 20,0 q10,13 20,0"} L${L.x + L.w},${L.y} L${L.x},${L.y} Z`} fill="rgba(255,255,255,0.55)" />
                {drizzle[i] && (<path d={`M${L.x + 3},${L.y + 4} h${L.w - 6} v7 q-9,15 -18,1 q-9,14 -18,0 q-9,15 -18,1 q-9,14 -18,0 q-9,15 -18,1 q-9,14 -18,0 ${L.w > 190 ? "q-9,15 -18,1 q-9,14 -18,0 q-9,15 -18,1 q-9,14 -18,0" : ""} v-8 Z`} fill="#8A5A33" opacity="0.92" />)}
                <rect x={L.x} y={L.y + L.h - 12} width={L.w} height="7" rx="3.5" fill="rgba(255,255,255,0.4)" />
              </g>
            ))}
            {tops.map((t) => (<g key={t.id} transform={`translate(${t.x} ${t.y}) scale(1.6)`} className="pop-place"><ToppingArt type={t.type} /></g>))}
          </svg>
        </div>
        {photo && <p className="pb-3 text-center text-xl font-extrabold text-teal-600">{t.photoText}</p>}
      </div>

      <p className="text-center text-base font-bold text-sky-700" aria-live="polite">{t.hints[hint]}</p>

      <div className="card-cloud p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {(["frost", "top", "drizzle"] as const).map((id) => { const name = t.tabs[id]; return (
            <button key={id} type="button" onClick={() => { setTab(id); setArm(id === "frost" ? { kind: "frost", color: FROST[0] } : id === "drizzle" ? { kind: "drizzle" } : { kind: "top", type: "stroberi" }); }}
              className={`min-h-12 rounded-full border-[3px] px-5 text-base font-extrabold shadow transition active:scale-95 ${tab === id ? "border-teal-400 bg-teal-50 text-teal-700" : "border-white bg-sky-100 text-sky-800"}`}>{name}</button>
          ); })}
        </div>
        {tab === "frost" && (
          <div className="tray-scroll">
            {FROST.map((c) => (
              <button key={c} type="button" aria-label={t.frostAria(c)} onClick={() => setArm({ kind: "frost", color: c })}
                className={`h-14 w-14 shrink-0 rounded-full border-4 shadow transition active:scale-90 ${arm?.kind === "frost" && arm.color === c ? "border-teal-400 scale-110" : "border-white"}`} style={{ background: `linear-gradient(160deg, #ffffff88, transparent), ${c}` }} />
            ))}
          </div>
        )}
        {tab === "top" && (
          <div className="tray-scroll">
            {TOPS.map((t) => (
              <button key={t.id} type="button" onClick={() => setArm({ kind: "top", type: t.id })}
                className={`flex min-h-14 shrink-0 flex-col items-center gap-1 rounded-3xl border-[3px] px-4 py-2 shadow transition active:scale-95 ${arm?.kind === "top" && arm.type === t.id ? "border-teal-400 bg-teal-50" : "border-white bg-sky-50"}`}>
                <svg viewBox="-29 -32 58 58" className="h-11 w-11"><g transform="scale(1.6)"><ToppingArt type={t.id} /></g></svg>
                <span className="text-xs font-extrabold text-sky-800">{t.name[locale]}</span>
              </button>
            ))}
          </div>
        )}
        {tab === "drizzle" && <p className="text-base font-semibold text-sky-900/70">{t.drizzleText}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn-candy btn-candy-pink min-h-12 px-6" onClick={takePhoto}>{t.photoBtn}</button>
          <button type="button" className="btn-candy btn-candy-white min-h-12 px-6" onClick={() => { setTops([]); setDrizzle([false, false, false]); setPhoto(false); setHint("newCake"); }}>{t.newBtn}</button>
        </div>
      </div>

      <section className="card-cloud p-4" aria-label={t.albumTitle}>
        <p className="text-lg font-extrabold text-sky-800">{t.albumTitle}</p>
        <button type="button" onClick={saveSnapshot} className="btn-candy btn-candy-pink mt-3 min-h-12 w-full px-5">{t.saveBtn}</button>
        {album && album.length > 0 ? (
          <>
            <p className="mt-2 text-sm font-semibold text-sky-900/60">{t.albumHint}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {album.map((sn, i) => (
                <div key={sn.id} className="relative overflow-hidden rounded-3xl border-[3px] border-white shadow">
                  <button type="button" onClick={() => loadSnapshot(sn)} aria-label={t.photoLabel(i + 1)}
                    className="block w-full transition active:scale-95 focus-visible:outline-4 focus-visible:outline-teal-400">
                    <CakePreview sn={sn} />
                  </button>
                  <button type="button" aria-label={t.deletePhoto}
                    onClick={() => setAlbum((prev) => (prev ?? []).filter((x) => x.id !== sn.id))}
                    className="absolute top-1 right-1 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-sm font-extrabold text-sky-700 shadow transition active:scale-90 focus-visible:outline-4 focus-visible:outline-teal-400">✕</button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-2 text-base font-semibold text-sky-900/60">{t.albumEmpty}</p>
        )}
      </section>

      <EarnSheet open={earnOpen} rewardLabel={t.rewardLabel} onEarn={() => { setTokens((v) => v + 1); setHint("earned"); }} onClose={() => setEarnOpen(false)} />
    </div>
  );
}
