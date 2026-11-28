"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { EarnSheet, TokenBar } from "@/components/EarnSheet";
import { CloudPuppy } from "@/components/CloudPuppy";
import { GameGuide } from "@/components/GameGuide";
import { SurahGate } from "@/components/SurahGate";
import { useLocale } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/data/prophets";

/* Bangun Masjid Blok v2 — isometric 3D-style builder.
   SVG cubes with 3 shaded faces, stackable on an 8x6 baseplate.
   Answer-first: correct answer = +5 blocks; cubes cost 1, specials 2-3. */

type PieceType = "cube" | "dome" | "crescent" | "door" | "window" | "minaret";
interface Piece { type: PieceType; color: string }

const COLS = 8, ROWS = 6;
const TW = 58, TH = 29, CH = 26;
const OX = 320, OY = 148;

/* Stacking geometry — derived from how Cube actually draws. A cube's top
   face centre sits CH above its bottomY, and the NEXT piece's bottom face
   centre sits FACE_H/2 above its own bottomY (FACE_H = its top-face
   diamond height = its width / 2). So the next piece's bottomY must be:
     prevBottomY - TOP_OFF[prev] + FACE_H[next] / 2
   The old code stepped by the full drawn height (CH) instead, leaving a
   FACE_H/2 = TH/2 (14.5px) sky gap between stacked cubes — they floated.
   TOP_OFF = distance from a piece's bottomY to the centre of the surface
   the next piece rests on. */
const TOP_OFF: Record<PieceType, number> = { cube: CH, door: CH, window: CH, dome: CH + 34, minaret: 58, crescent: 12 };
const FACE_H: Record<PieceType, number> = { cube: TW / 2, door: TW / 2, window: TW / 2, dome: TW / 2, crescent: TW / 2, minaret: 16 };
const MAX_TOP = 150;

/** Cumulative bottomY offsets (from the tile centre) for a stack. */
function stackOffsets(stack: Piece[]): number[] {
  const out: number[] = [];
  let cur = 0;
  stack.forEach((p, i) => {
    if (i > 0) cur += TOP_OFF[stack[i - 1].type] - FACE_H[p.type] / 2;
    out.push(cur);
  });
  return out;
}
/** Height of the stack's resting surface (top face centre) above the tile. */
function stackTop(stack: Piece[]): number {
  if (stack.length === 0) return 0;
  const offs = stackOffsets(stack);
  return offs[offs.length - 1] + TOP_OFF[stack[stack.length - 1].type];
}
const COST: Record<PieceType, number> = { cube: 1, door: 2, window: 2, dome: 3, minaret: 3, crescent: 2 };
const COLORS = ["#7EC8F7", "#FFB7D5", "#7ED8B2", "#B79CFF", "#FFD66E", "#FFFFFF"];
const SPECIALS: { type: PieceType; name: LocalizedText; color: string }[] = [
  { type: "dome", name: { id: "Kubah", en: "Dome", ja: "ドーム" }, color: "#3FBFB2" },
  { type: "minaret", name: { id: "Menara", en: "Minaret", ja: "ミナレット" }, color: "#FFFFFF" },
  { type: "door", name: { id: "Pintu", en: "Door", ja: "ドア" }, color: "#FFF6E8" },
  { type: "window", name: { id: "Jendela", en: "Window", ja: "窓" }, color: "#EAF7FF" },
  { type: "crescent", name: { id: "Bulan Sabit", en: "Crescent Moon", ja: "三日月" }, color: "#FFD66E" },
];

type HintKey = "start" | "erased" | "tooTall" | "crescentFirst" | "celebrate" | "cleared";
type HintState = { kind: HintKey } | { kind: "notEnough"; cost: number };

const T = {
  id: {
    title: "Bangun Masjid Blok",
    subtitle: "Jawab soal dulu, dapat +5 blok, lalu susun masjid 3D-mu!",
    challengeLine: "Tantangan: bangun 1 kubah, 2 menara, dan 1 pintu!",
    pillDome: "Kubah",
    pillMinaret: (n: number) => `Menara ${n}/2`,
    pillDoor: "Pintu",
    doneChip: "Masjid Selesai!",
    boardAria: "Papan isometrik untuk membangun masjid",
    tileTitle: (x: number, y: number) => `Ubin ${x},${y}`,
    colorTitle: "Blok Warna",
    costOne: "(1 blok)",
    specialsTitle: "Potongan Istimewa",
    costLabel: (n: number) => `${n} blok`,
    eraserName: "Penghapus",
    freeLabel: "gratis",
    celebrateBtn: "Rayakan Masjidku",
    clearBtn: "Bersihkan Papan",
    tokenUnit: "Blok",
    earnLabel: "Jawab untuk dapat +5 Blok",
    rewardLabel: "+5 Blok",
    hints: {
      start: "Jawab soal untuk dapat +5 blok, lalu ketuk ubin untuk membangun!",
      erased: "Potongan teratas dihapus",
      tooTall: "Sudah tinggi sekali! Coba ubin lain ya",
      crescentFirst: "Bulan sabit ditaruh di atas bangunan — bangun dulu di bawahnya ya",
      celebrate: "Masya Allah! Masjidmu selesai — ada kubah, dua menara, dan pintu!",
      cleared: "Papan dibersihkan — ayo bangun lagi!",
    } satisfies Record<HintKey, string>,
    notEnough: (cost: number) => `Blok kurang! Potongan ini butuh ${cost} blok — jawab soal dulu yuk`,
  },
  en: {
    title: "Build a Block Mosque",
    subtitle: "Answer questions, get +5 blocks, then build your 3D mosque!",
    challengeLine: "Challenge: build 1 dome, 2 minarets, and 1 door!",
    pillDome: "Dome",
    pillMinaret: (n: number) => `Minarets ${n}/2`,
    pillDoor: "Door",
    doneChip: "Mosque Finished!",
    boardAria: "Isometric board for building a mosque",
    tileTitle: (x: number, y: number) => `Tile ${x},${y}`,
    colorTitle: "Color Blocks",
    costOne: "(1 block)",
    specialsTitle: "Special Pieces",
    costLabel: (n: number) => `${n} blocks`,
    eraserName: "Eraser",
    freeLabel: "free",
    celebrateBtn: "Celebrate My Mosque",
    clearBtn: "Clear the Board",
    tokenUnit: "Blocks",
    earnLabel: "Answer to get +5 Blocks",
    rewardLabel: "+5 Blocks",
    hints: {
      start: "Answer a question to get +5 blocks, then tap a tile to build!",
      erased: "Top piece removed",
      tooTall: "That's very tall already! Try another tile",
      crescentFirst: "The crescent goes on top of a building — build something under it first",
      celebrate: "Masha Allah! Your mosque is finished — it has a dome, two minarets, and a door!",
      cleared: "Board cleared — let's build again!",
    } satisfies Record<HintKey, string>,
    notEnough: (cost: number) => `Not enough blocks! This piece needs ${cost} blocks — answer a question first`,
  },
  ja: {
    title: "ブロックモスク作り",
    subtitle: "もんだいに答えて+5ブロックもらい、3Dモスクを建てよう！",
    challengeLine: "チャレンジ：ドーム1つ、ミナレット2つ、ドア1つを建てよう！",
    pillDome: "ドーム",
    pillMinaret: (n: number) => `ミナレット ${n}/2`,
    pillDoor: "ドア",
    doneChip: "モスク完成！",
    boardAria: "モスクを建てるボード",
    tileTitle: (x: number, y: number) => `タイル ${x},${y}`,
    colorTitle: "カラーブロック",
    costOne: "(1ブロック)",
    specialsTitle: "特別なピース",
    costLabel: (n: number) => `${n}ブロック`,
    eraserName: "消しゴム",
    freeLabel: "無料",
    celebrateBtn: "モスクをお祝い",
    clearBtn: "ボードをきれいに",
    tokenUnit: "ブロック",
    earnLabel: "答えて+5ブロック",
    rewardLabel: "+5 ブロック",
    hints: {
      start: "もんだいに答えて+5ブロックもらい、タイルをタップして建てよう！",
      erased: "一番上のピースを消したよ",
      tooTall: "もうすごく高いよ！ほかのタイルにしてね",
      crescentFirst: "三日月は建物の上に置くよ — まず下を建ててね",
      celebrate: "マシャアッラー！モスクが完成 — ドームと2つのミナレットとドアがあるよ！",
      cleared: "ボードをきれいにしたよ — また建てよう！",
    } satisfies Record<HintKey, string>,
    notEnough: (cost: number) => `ブロックが足りない！このピースは${cost}ブロックいるよ — まずもんだいに答えてね`,
  },
} as const;

interface HintDict {
  hints: Record<HintKey, string>;
  notEnough: (cost: number) => string;
}

function hintText(h: HintState, t: HintDict): string {
  return h.kind === "notEnough" ? t.notEnough(h.cost) : t.hints[h.kind];
}

const SAVE_KEY = "belajarngaji:v2:mosque";

function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}
const proj = (x: number, y: number) => ({ px: OX + (x - y) * (TW / 2), py: OY + (x + y) * (TH / 2) });
const key = (x: number, y: number) => `${x},${y}`;

/** One isometric cube. (cx, bottomY) = centre of its bottom diamond. */
function Cube({ cx, bottomY, w = TW, h = CH, color }: { cx: number; bottomY: number; w?: number; h?: number; color: string }) {
  const th = w / 2, topY = bottomY - h;
  return (
    <g>
      <polygon points={`${cx},${topY - th / 2} ${cx + w / 2},${topY} ${cx},${topY + th / 2} ${cx - w / 2},${topY}`} fill={shade(color, 1.18)} stroke="#ffffff" strokeWidth="1" />
      <polygon points={`${cx - w / 2},${topY} ${cx},${topY + th / 2} ${cx},${bottomY} ${cx - w / 2},${bottomY - th / 2}`} fill={shade(color, 0.92)} stroke="#ffffff" strokeWidth="1" />
      <polygon points={`${cx + w / 2},${topY} ${cx},${topY + th / 2} ${cx},${bottomY} ${cx + w / 2},${bottomY - th / 2}`} fill={shade(color, 0.72)} stroke="#ffffff" strokeWidth="1" />
      {/* studs like a toy brick */}
      <ellipse cx={cx - w / 5} cy={topY - 1} rx={w / 9} ry={w / 16} fill={shade(color, 1.3)} />
      <ellipse cx={cx + w / 5} cy={topY - 1} rx={w / 9} ry={w / 16} fill={shade(color, 1.3)} />
    </g>
  );
}

function PieceArt({ piece, cx, bottomY }: { piece: Piece; cx: number; bottomY: number }) {
  const topY = bottomY - CH;
  switch (piece.type) {
    case "cube":
      return <Cube cx={cx} bottomY={bottomY} color={piece.color} />;
    case "door":
      return (<g>
        <Cube cx={cx} bottomY={bottomY} color={piece.color} />
        <path d={`M${cx - 11},${bottomY - 1} L${cx - 11},${topY + 13} Q${cx},${topY + 2} ${cx + 11},${topY + 13} L${cx + 11},${bottomY - 1} Z`} fill="#9A6B3F" stroke="#7A4E27" strokeWidth="2" />
        <circle cx={cx + 5} cy={topY + 19} r="2.2" fill="#FFD66E" />
      </g>);
    case "window":
      return (<g>
        <Cube cx={cx} bottomY={bottomY} color={piece.color} />
        <path d={`M${cx - 10},${bottomY - 4} L${cx - 10},${topY + 12} Q${cx},${topY + 3} ${cx + 10},${topY + 12} L${cx + 10},${bottomY - 4} Z`} fill="#7EC8F7" stroke="#E9B949" strokeWidth="2.4" />
        <line x1={cx} y1={topY + 7} x2={cx} y2={bottomY - 4} stroke="#E9B949" strokeWidth="2" />
      </g>);
    case "dome":
      return (<g>
        <Cube cx={cx} bottomY={bottomY} color="#FFFFFF" />
        <path d={`M${cx - 25},${topY + 2} C${cx - 25},${topY - 24} ${cx - 11},${topY - 33} ${cx},${topY - 35} C${cx + 11},${topY - 33} ${cx + 25},${topY - 24} ${cx + 25},${topY + 2} Z`} fill={piece.color} stroke={shade(piece.color, 0.75)} strokeWidth="2" />
        <path d={`M${cx - 14},${topY - 20} C${cx - 8},${topY - 27} ${cx - 3},${topY - 30} ${cx},${topY - 31}`} stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.65" />
        <line x1={cx} y1={topY - 35} x2={cx} y2={topY - 44} stroke="#E9B949" strokeWidth="3" />
        <path d={`M${cx + 5},${topY - 52} a7,7 0 1,0 4,10 a5.6,5.6 0 1,1 -4,-10 Z`} fill="#FFD66E" />
      </g>);
    case "minaret":
      return (<g>
        <Cube cx={cx} bottomY={bottomY} w={32} h={58} color={piece.color} />
        <ellipse cx={cx} cy={bottomY - 44} rx="20" ry="7" fill="#7EC8F7" stroke="#4A9BD8" strokeWidth="2" />
        <path d={`M${cx - 12},${bottomY - 48} L${cx},${bottomY - 70} L${cx + 12},${bottomY - 48} Z`} fill="#3FBFB2" stroke="#2A968B" strokeWidth="2" />
        <path d={`M${cx + 3},${bottomY - 76} a5,5 0 1,0 3,7 a4,4 0 1,1 -3,-7 Z`} fill="#FFD66E" />
        <path d={`M${cx - 6},${bottomY - 16} L${cx - 6},${bottomY - 24} Q${cx},${bottomY - 28} ${cx + 6},${bottomY - 24} L${cx + 6},${bottomY - 16} Z`} fill="#7EC8F7" />
      </g>);
    case "crescent":
      return (<g>
        <line x1={cx} y1={bottomY} x2={cx} y2={bottomY - 12} stroke="#E9B949" strokeWidth="3" />
        <path d={`M${cx + 8},${bottomY - 30} a11,11 0 1,0 6,16 a8.8,8.8 0 1,1 -6,-16 Z`} fill="#FFD66E" stroke="#E9B949" strokeWidth="1.6" />
      </g>);
  }
}

export function BuildMosqueGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [stacks, setStacks] = useState<Record<string, Piece[]>>({});
  const [blocks, setBlocks] = useState(0);
  const [earnOpen, setEarnOpen] = useState(false);
  const [sel, setSel] = useState<{ type: PieceType; color: string }>({ type: "cube", color: COLORS[0] });
  const [eraser, setEraser] = useState(false);
  const [hint, setHint] = useState<HintState>({ kind: "start" });
  const [celebrated, setCelebrated] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as { stacks: Record<string, Piece[]>; blocks: number };
        if (s.stacks) setStacks(s.stacks);
        if (typeof s.blocks === "number") setBlocks(s.blocks);
      }
    } catch { /* ignore */ }
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify({ stacks, blocks })); } catch { /* ignore */ }
  }, [stacks, blocks]);

  const counts = useMemo(() => {
    const c: Record<PieceType, number> = { cube: 0, dome: 0, crescent: 0, door: 0, window: 0, minaret: 0 };
    Object.values(stacks).flat().forEach((p) => { c[p.type]++; });
    return c;
  }, [stacks]);
  const challengeDone = counts.dome >= 1 && counts.minaret >= 2 && counts.door >= 1;

  useEffect(() => {
    if (challengeDone && !celebrated) {
      setCelebrated(true);
      confetti({ particleCount: 200, spread: 120, origin: { y: 0.4 }, colors: ["#7EC8F7", "#FFB7D5", "#FFD66E", "#3FBFB2", "#ffffff"] });
      setHint({ kind: "celebrate" });
    }
    if (!challengeDone) setCelebrated(false);
  }, [challengeDone, celebrated]);

  const tapTile = (x: number, y: number) => {
    const k = key(x, y);
    const stack = stacks[k] ?? [];
    if (eraser) {
      if (stack.length === 0) return;
      setStacks((s) => ({ ...s, [k]: stack.slice(0, -1) }));
      setHint({ kind: "erased" });
      return;
    }
    const nextStack = [...stack, { type: sel.type, color: sel.color }];
    if (stack.length >= 6 || stackTop(nextStack) > MAX_TOP) { setHint({ kind: "tooTall" }); return; }
    if (sel.type === "crescent" && stack.length === 0) { setHint({ kind: "crescentFirst" }); return; }
    const cost = COST[sel.type];
    if (blocks < cost) { setEarnOpen(true); setHint({ kind: "notEnough", cost }); return; }
    setBlocks((b) => b - cost);
    setStacks((s) => ({ ...s, [k]: [...stack, { type: sel.type, color: sel.color }] }));
  };

  const tiles: { x: number; y: number }[] = [];
  for (let sIdx = 0; sIdx < COLS + ROWS - 1; sIdx++)
    for (let x = 0; x < COLS; x++) { const y = sIdx - x; if (y >= 0 && y < ROWS) tiles.push({ x, y }); }

  const plateTop = proj(0, 0), plateRight = proj(COLS - 1, 0), plateBottom = proj(COLS - 1, ROWS - 1), plateLeft = proj(0, ROWS - 1);

  return (
    <div className="flex flex-col gap-4">
      <GameGuide gameId="bangun-masjid" title={{ id: "Bangun Masjid Blok", en: "Build a Block Mosque", ja: "ブロックモスク作り" }} steps={[{ icon: "⭐", text: { id: "Jawab soal untuk dapat blok", en: "Answer a question to get blocks", ja: "もんだいに答えてブロックをもらおう" } }, { icon: "🧱", text: { id: "Ketuk ubin untuk menaruh. Ketuk lagi untuk menumpuk", en: "Tap a tile to place. Tap again to stack", ja: "タイルをタップして置こう。もう一度タップで積めるよ" } }, { icon: "🕌", text: { id: "Selesaikan tantangan: kubah, menara, pintu!", en: "Finish the challenge: dome, minaret, door!", ja: "チャレンジを完成させよう：ドーム、ミナレット、ドア！" } }]} />
      <SurahGate gameId="bangun-masjid" />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0"><CloudPuppy size={64} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      <TokenBar balance={blocks} unit={t.tokenUnit} earnLabel={t.earnLabel} onEarnClick={() => setEarnOpen(true)} />

      {/* challenge — the goal, stated in one sentence before playing */}
      <p className="text-center text-lg font-extrabold text-sky-800">
        {t.challengeLine}
      </p>
      <div className="flex flex-wrap gap-2">
        <ChallengePill done={counts.dome >= 1} label={t.pillDome} />
        <ChallengePill done={counts.minaret >= 2} label={t.pillMinaret(Math.min(2, counts.minaret))} />
        <ChallengePill done={counts.door >= 1} label={t.pillDoor} />
        {challengeDone && <span className="chip-token">{t.doneChip}</span>}
      </div>

      {/* ISO SCENE */}
      <div className="card-cloud overflow-hidden p-2">
        <svg viewBox="0 0 640 520" className="block h-auto w-full select-none" role="application" aria-label={t.boardAria}>
          <defs>
            <linearGradient id="isoSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8ED6FF" /><stop offset="70%" stopColor="#EAF7FF" /><stop offset="100%" stopColor="#FFF3F8" />
            </linearGradient>
          </defs>
          <rect width="640" height="520" fill="url(#isoSky)" />
          <circle cx="556" cy="62" r="26" fill="#FFD66E" stroke="#F5B81E" strokeWidth="3" />
          <g className="cloud-drift">
            <ellipse cx="110" cy="64" rx="42" ry="18" fill="#fff" /><ellipse cx="140" cy="54" rx="28" ry="15" fill="#fff" />
            <ellipse cx="430" cy="40" rx="34" ry="14" fill="#fff" opacity="0.9" />
          </g>
          <path d="M0,470 Q120,430 260,462 T640,452 L640,520 L0,520 Z" fill="#B7EDD2" />
          <path d="M0,492 Q180,462 360,488 T640,482 L640,520 L0,520 Z" fill="#8FE0B8" />

          {/* plate thickness */}
          <polygon points={`${plateRight.px + TW / 2},${plateRight.py} ${plateBottom.px},${plateBottom.py + TH / 2} ${plateBottom.px},${plateBottom.py + TH / 2 + 18} ${plateRight.px + TW / 2},${plateRight.py + 18}`} fill="#D9A05F" />
          <polygon points={`${plateLeft.px - TW / 2},${plateLeft.py} ${plateBottom.px},${plateBottom.py + TH / 2} ${plateBottom.px},${plateBottom.py + TH / 2 + 18} ${plateLeft.px - TW / 2},${plateLeft.py + 18}`} fill="#B97F3E" />
          <polygon points={`${plateTop.px},${plateTop.py - TH / 2} ${plateRight.px + TW / 2},${plateRight.py} ${plateBottom.px},${plateBottom.py + TH / 2} ${plateLeft.px - TW / 2},${plateLeft.py}`} fill="#FFF9EC" />

          {/* tiles */}
          {tiles.map(({ x, y }) => {
            const { px, py } = proj(x, y);
            return (<polygon key={`t${x}-${y}`} points={`${px},${py - TH / 2} ${px + TW / 2},${py} ${px},${py + TH / 2} ${px - TW / 2},${py}`} fill={(x + y) % 2 === 0 ? "#FFF3D6" : "#FFE9BC"} stroke="#EBCB8B" strokeWidth="1" />);
          })}

          {/* stacks back-to-front — each level's bottomY comes from
              stackOffsets, so every piece sits exactly on the one below */}
          {tiles.map(({ x, y }) => {
            const stack = stacks[key(x, y)] ?? [];
            const { px, py } = proj(x, y);
            const offs = stackOffsets(stack);
            return (
              <g key={`s${x}-${y}`}>
                {stack.map((piece, i) => (
                  <g key={i} className="pop-place"><PieceArt piece={piece} cx={px} bottomY={py - offs[i]} /></g>
                ))}
              </g>
            );
          })}

          {/* click layer at stack tops */}
          {tiles.map(({ x, y }) => {
            const stack = stacks[key(x, y)] ?? [];
            const { px, py } = proj(x, y);
            const cy = py - stackTop(stack);
            return (
              <polygon key={`c${x}-${y}`} points={`${px},${cy - TH / 2} ${px + TW / 2},${cy} ${px},${cy + TH / 2} ${px - TW / 2},${cy}`}
                fill="transparent" style={{ cursor: "pointer" }} onClick={() => tapTile(x, y)}>
                <title>{t.tileTitle(x + 1, y + 1)}</title>
              </polygon>
            );
          })}
        </svg>
      </div>

      <p className="text-center text-base font-bold text-sky-700" aria-live="polite">{hintText(hint, t)}</p>

      {/* palette */}
      <div className="card-cloud p-4">
        <p className="text-base font-extrabold text-sky-800">{t.colorTitle} <span className="font-bold text-pink-500">{t.costOne}</span></p>
        <div className="tray-scroll no-scrollbar">
          {COLORS.map((c) => (
            <button key={c} type="button" onClick={() => { setSel({ type: "cube", color: c }); setEraser(false); }}
              className={`rounded-3xl border-[3px] p-1.5 shadow-sm transition active:scale-95 ${!eraser && sel.type === "cube" && sel.color === c ? "border-sky-500 ring-4 ring-sky-200" : "border-white bg-white"}`}>
              <svg viewBox="-32 -34 64 68" className="h-14 w-14" aria-hidden="true"><Cube cx={0} bottomY={16} w={52} h={24} color={c} /></svg>
            </button>
          ))}
        </div>
        <p className="mt-1 text-base font-extrabold text-sky-800">{t.specialsTitle}</p>
        <div className="tray-scroll no-scrollbar">
          {SPECIALS.map((sp) => (
            <button key={sp.type} type="button" onClick={() => { setSel({ type: sp.type, color: sp.color }); setEraser(false); }}
              className={`flex w-24 flex-col items-center rounded-3xl border-[3px] bg-sky-50 p-1.5 shadow-sm transition active:scale-95 ${!eraser && sel.type === sp.type ? "border-pink-400 ring-4 ring-pink-200" : "border-white"}`}>
              <svg viewBox="-34 -78 68 96" className="h-14 w-14" aria-hidden="true"><PieceArt piece={{ type: sp.type, color: sp.color }} cx={0} bottomY={14} /></svg>
              <span className="text-[13px] font-extrabold leading-tight text-sky-900">{sp.name[locale]}</span>
              <span className="text-[12px] font-bold text-pink-500">{t.costLabel(COST[sp.type])}</span>
            </button>
          ))}
          <button type="button" onClick={() => setEraser(true)}
            className={`flex w-24 flex-col items-center justify-center rounded-3xl border-[3px] bg-white p-1.5 shadow-sm transition active:scale-95 ${eraser ? "border-rose-400 ring-4 ring-rose-200" : "border-white"}`}>
            <svg viewBox="-20 -20 40 40" className="h-14 w-14" aria-hidden="true">
              <path d="M-12,10 L4,-8 a5,5 0 0,1 7,0 l3,3 a5,5 0 0,1 0,7 L2,10 Z" fill="#FFB7D5" stroke="#E7548F" strokeWidth="2.4" />
              <line x1="-14" y1="14" x2="16" y2="14" stroke="#E7548F" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="text-[13px] font-extrabold text-sky-900">{t.eraserName}</span>
            <span className="text-[12px] font-bold text-sky-500">{t.freeLabel}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className="btn-candy flex-1"
          onClick={() => confetti({ particleCount: 160, spread: 110, origin: { y: 0.45 }, colors: ["#7EC8F7", "#FFB7D5", "#FFD66E", "#3FBFB2"] })}>
          {t.celebrateBtn}
        </button>
        <button type="button" className="btn-candy btn-candy-white flex-1"
          onClick={() => { setStacks({}); setHint({ kind: "cleared" }); }}>
          {t.clearBtn}
        </button>
      </div>

      <EarnSheet open={earnOpen} rewardLabel={t.rewardLabel} onEarn={() => setBlocks((b) => b + 5)} onClose={() => setEarnOpen(false)} />
    </div>
  );
}

function ChallengePill({ done, label }: { done: boolean; label: string }) {
  return (
    <span className={`inline-flex min-h-12 items-center gap-2 rounded-full border-[3px] px-4 text-base font-extrabold shadow ${done ? "border-emerald-300 bg-emerald-100 text-emerald-700" : "border-white bg-white/85 text-sky-800"}`}>
      <span className={`grid h-6 w-6 place-items-center rounded-full text-sm text-white ${done ? "bg-emerald-400" : "bg-sky-300"}`}>{done ? "✓" : "•"}</span>
      {label}
    </span>
  );
}
