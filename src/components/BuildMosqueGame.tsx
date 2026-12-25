"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { EarnSheet, TokenBar } from "@/components/EarnSheet";
import { CloudPuppy } from "@/components/CloudPuppy";
import { GameGuide } from "@/components/GameGuide";
import { SurahGate } from "@/components/SurahGate";
import { useLocale } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/data/prophets";

/* Bangun Masjid Blok — simple voxel builder.
   A small grass island, a Minecraft-style hotbar (original art/textures),
   tap-to-place / tap-to-break, rotate view, and undo. Answer-first:
   a correct answer earns +10 blocks; placing spends them, breaking refunds. */

type PieceType = "cube" | "dome" | "crescent" | "door" | "window" | "minaret";
interface Piece { type: PieceType; color: string }
interface Snapshot { stacks: Record<string, Piece[]>; blocks: number }
interface MosqueSnapshot { id: number; stacks: Record<string, Piece[]> }

const COLS = 8, ROWS = 6;
const TW = 58, TH = 29, CH = 32;
const OX = 320, OY = 176;

/* Stacking geometry: a piece's top resting surface sits TOP_OFF above its
   bottomY; the next piece's bottom face centre sits FACE_H/2 above its own
   bottomY, so each level steps by TOP_OFF[prev] - FACE_H[next]/2. */
const TOP_OFF: Record<PieceType, number> = { cube: CH, door: CH, window: CH, dome: CH + 38, minaret: 72, crescent: 14 };
const FACE_H: Record<PieceType, number> = { cube: TW / 2, door: TW / 2, window: TW / 2, dome: TW / 2, crescent: TW / 2, minaret: 18 };

function stackOffsets(stack: Piece[]): number[] {
  const out: number[] = [];
  let cur = 0;
  stack.forEach((p, i) => {
    if (i > 0) {
      cur += TOP_OFF[stack[i - 1].type] - FACE_H[p.type] / 2;
      // A crescent sits on the finial, above the dome/minaret roofline.
      if (p.type === "crescent" && stack[i - 1].type === "dome") cur += 18;
      if (p.type === "crescent" && stack[i - 1].type === "minaret") cur += 22;
    }
    out.push(cur);
  });
  return out;
}
function stackTop(stack: Piece[]): number {
  if (stack.length === 0) return 0;
  const offs = stackOffsets(stack);
  return offs[offs.length - 1] + TOP_OFF[stack[stack.length - 1].type];
}

const COST: Record<PieceType, number> = { cube: 1, door: 2, window: 2, dome: 3, minaret: 3, crescent: 2 };

type Texture = "grass" | "brick" | "smooth" | "tile" | "wool" | "planks" | "gold" | "speckle";
interface Material { id: string; name: LocalizedText; color: string; texture: Texture }
const MATERIALS: Material[] = [
  { id: "grass", name: { id: "Blok Rumput", en: "Grass Block", ja: "草ブロック" }, color: "#67C74D", texture: "grass" },
  { id: "sandstone", name: { id: "Batu Pasir", en: "Sandstone", ja: "砂岩" }, color: "#E7D29A", texture: "brick" },
  { id: "quartz", name: { id: "Batu Putih", en: "White Stone", ja: "白い石" }, color: "#FFFFFF", texture: "smooth" },
  { id: "teal", name: { id: "Ubin Toska", en: "Teal Tile", ja: "青緑タイル" }, color: "#35B8A8", texture: "tile" },
  { id: "wool", name: { id: "Wol Pink", en: "Pink Wool", ja: "ピンクの羊毛" }, color: "#FFB7D5", texture: "wool" },
  { id: "wood", name: { id: "Papan Kayu", en: "Wood Planks", ja: "木の板" }, color: "#B07A45", texture: "planks" },
  { id: "gold", name: { id: "Blok Emas", en: "Gold Block", ja: "金ブロック" }, color: "#FFD66E", texture: "gold" },
];
const SPECIALS: { type: PieceType; name: LocalizedText; color: string }[] = [
  { type: "dome", name: { id: "Kubah", en: "Dome", ja: "ドーム" }, color: "#35B8A8" },
  { type: "minaret", name: { id: "Menara", en: "Minaret", ja: "ミナレット" }, color: "#FFFFFF" },
  { type: "door", name: { id: "Pintu", en: "Door", ja: "ドア" }, color: "#E7D29A" },
  { type: "window", name: { id: "Jendela", en: "Window", ja: "窓" }, color: "#FFFFFF" },
  { type: "crescent", name: { id: "Bulan Sabit", en: "Crescent Moon", ja: "三日月" }, color: "#FFD66E" },
];

type HintKey = "start" | "placed" | "broke" | "tooTall" | "crescentFirst" | "topOnly" | "celebrate" | "cleared" | "rotated" | "undo" | "noUndo" | "saved" | "restored" | "albumEmptySave";
type HintState = { kind: HintKey } | { kind: "notEnough"; cost: number };

const T = {
  id: {
    title: "Bangun Masjid Blok",
    subtitle: "Jawab soal, dapat +10 blok, lalu bangun masjid kotakmu — ketuk, tumpuk, putar!",
    challengeLine: "Tantangan: bangun 1 kubah, 2 menara, dan 1 pintu!",
    pillDome: "Kubah",
    pillMinaret: (n: number) => `Menara ${n}/2`,
    pillDoor: "Pintu",
    doneChip: "Masjid Selesai!",
    boardAria: "Pulau rumput untuk membangun masjid dari blok",
    tileTitle: (x: number, y: number) => `Kotak ${x},${y}`,
    hotbarTitle: "Kotak Blok",
    placeMode: "Pasang",
    breakMode: "Hancurkan",
    undoBtn: "Urungkan",
    rotateLeft: "Putar kiri",
    rotateRight: "Putar kanan",
    costLabel: (n: number) => `${n} blok`,
    eraserName: "Hancurkan",
    freeLabel: "kembali",
    celebrateBtn: "Rayakan Masjidku",
    clearBtn: "Bersihkan Pulau",
    saveBtn: "📸 Simpan ke Album Masjidku",
    albumTitle: "📸 Album Masjidku",
    albumEmpty: "Belum ada foto masjid. Bangun masjidmu, lalu simpan fotonya di sini!",
    albumHint: "Ketuk foto untuk membangunnya lagi. Blok berpindah dengan adil — blok lebih kembali, blok kurang terpakai.",
    snowCaption: "❄ Salju turun pelan-pelan di pulau masjidmu!",
    photoLabel: (n: number) => `Foto masjid ${n}`,
    deletePhoto: "Hapus foto ini",
    tokenUnit: "Blok",
    earnLabel: "Jawab untuk dapat +10 Blok",
    rewardLabel: "+10 Blok",
    hints: {
      start: "Jawab soal untuk dapat +10 blok, pilih blok di kotak bawah, lalu ketuk rumput untuk memasang!",
      placed: "Blok terpasang! Ketuk di atasnya untuk menumpuk lebih tinggi",
      broke: "Blok dihancurkan dan kembali ke kantongmu",
      tooTall: "Sudah tinggi sekali! Coba kotak lain atau putar kameranya",
      crescentFirst: "Bulan sabit ditaruh di atas bangunan — bangun dulu di bawahnya ya",
      topOnly: "Bulan sabit itu paling atas — tidak bisa ditumpuk lagi ya",
      celebrate: "Masya Allah! Masjidmu selesai — ada kubah, dua menara, dan pintu!",
      cleared: "Pulau dibersihkan — ayo bangun lagi!",
      rotated: "Kamera diputar — sekarang sisi lain yang terlihat",
      undo: "Langkah terakhir diurungkan",
      noUndo: "Belum ada langkah untuk diurungkan",
      saved: "Tersimpan di Album Masjidku! 📸",
      restored: "Masjid dari fotomu dibangun lagi! 🕌",
      albumEmptySave: "Bangun dulu masjidnya, baru simpan fotonya ya!",
    } satisfies Record<HintKey, string>,
    notEnough: (cost: number) => `Blok kurang! Ini butuh ${cost} blok — jawab soal dulu yuk`,
  },
  en: {
    title: "Build a Block Mosque",
    subtitle: "Answer questions, get +10 blocks, then build your blocky mosque — tap, stack, rotate!",
    challengeLine: "Challenge: build 1 dome, 2 minarets, and 1 door!",
    pillDome: "Dome",
    pillMinaret: (n: number) => `Minarets ${n}/2`,
    pillDoor: "Door",
    doneChip: "Mosque Finished!",
    boardAria: "Grass island for building a mosque from blocks",
    tileTitle: (x: number, y: number) => `Square ${x},${y}`,
    hotbarTitle: "Block Bar",
    placeMode: "Place",
    breakMode: "Break",
    undoBtn: "Undo",
    rotateLeft: "Rotate left",
    rotateRight: "Rotate right",
    costLabel: (n: number) => `${n} blocks`,
    eraserName: "Break",
    freeLabel: "refund",
    celebrateBtn: "Celebrate My Mosque",
    clearBtn: "Clear the Island",
    saveBtn: "📸 Save to My Mosque Album",
    albumTitle: "📸 My Mosque Album",
    albumEmpty: "No mosque photos yet. Build your mosque, then save its photo here!",
    albumHint: "Tap a photo to build it again. Blocks move fairly — extra blocks come back, missing blocks are used.",
    snowCaption: "❄ Snow is falling gently on your mosque island!",
    photoLabel: (n: number) => `Mosque photo ${n}`,
    deletePhoto: "Delete this photo",
    tokenUnit: "Blocks",
    earnLabel: "Answer to get +10 Blocks",
    rewardLabel: "+10 Blocks",
    hints: {
      start: "Answer a question to get +10 blocks, pick a block below, then tap the grass to place it!",
      placed: "Block placed! Tap on top of it to stack higher",
      broke: "Block broken and returned to your bag",
      tooTall: "That's very tall already! Try another square or rotate the camera",
      crescentFirst: "The crescent goes on top of a building — build something under it first",
      topOnly: "The crescent is the very top — nothing can stack on it",
      celebrate: "Masha Allah! Your mosque is finished — it has a dome, two minarets, and a door!",
      cleared: "Island cleared — let's build again!",
      rotated: "Camera rotated — now you can see the other side",
      undo: "Last step undone",
      noUndo: "Nothing to undo yet",
      saved: "Saved to My Mosque Album! 📸",
      restored: "Your mosque from the photo is built again! 🕌",
      albumEmptySave: "Build your mosque first, then save its photo!",
    } satisfies Record<HintKey, string>,
    notEnough: (cost: number) => `Not enough blocks! This needs ${cost} blocks — answer a question first`,
  },
  ja: {
    title: "ブロックモスク作り",
    subtitle: "もんだいに答えて+10ブロックもらい、四角いモスクを建てよう — タップ、積む、回す！",
    challengeLine: "チャレンジ：ドーム1つ、ミナレット2つ、ドア1つを建てよう！",
    pillDome: "ドーム",
    pillMinaret: (n: number) => `ミナレット ${n}/2`,
    pillDoor: "ドア",
    doneChip: "モスク完成！",
    boardAria: "ブロックでモスクを建てる草の島",
    tileTitle: (x: number, y: number) => `マス ${x},${y}`,
    hotbarTitle: "ブロックバー",
    placeMode: "置く",
    breakMode: "こわす",
    undoBtn: "もどす",
    rotateLeft: "左に回す",
    rotateRight: "右に回す",
    costLabel: (n: number) => `${n}ブロック`,
    eraserName: "こわす",
    freeLabel: "もどる",
    celebrateBtn: "モスクをお祝い",
    clearBtn: "島をきれいに",
    saveBtn: "📸 モスクアルバムに保存",
    albumTitle: "📸 わたしのモスクアルバム",
    albumEmpty: "まだ写真がないよ。モスクを建てて、写真をここに保存しよう！",
    albumHint: "写真をタップするとまた建てられるよ。ブロックは公平に動くよ — あまった分はもどり、足りない分は使われるよ。",
    snowCaption: "❄ モスクの島に雪がふわふわ降っているよ！",
    photoLabel: (n: number) => `モスクの写真 ${n}`,
    deletePhoto: "この写真を消す",
    tokenUnit: "ブロック",
    earnLabel: "答えて+10ブロック",
    rewardLabel: "+10 ブロック",
    hints: {
      start: "もんだいに答えて+10ブロックもらい、下でブロックを選んで、草をタップして置こう！",
      placed: "ブロックを置いたよ！上をタップするともっと積めるよ",
      broke: "ブロックをこわして、かばんにもどったよ",
      tooTall: "もうすごく高いよ！ほかのマスにするか、カメラを回してね",
      crescentFirst: "三日月は建物の上に置くよ — まず下を建ててね",
      topOnly: "三日月が一番上だよ — その上には積めないよ",
      celebrate: "マシャアッラー！モスクが完成 — ドームと2つのミナレットとドアがあるよ！",
      cleared: "島をきれいにしたよ — また建てよう！",
      rotated: "カメラを回したよ — 反対側が見えるね",
      undo: "最後のステップをもどしたよ",
      noUndo: "まだもどすステップがないよ",
      saved: "モスクアルバムに保存したよ！📸",
      restored: "写真のモスクをまた建てたよ！🕌",
      albumEmptySave: "まずモスクを建ててから、写真を保存してね！",
    } satisfies Record<HintKey, string>,
    notEnough: (cost: number) => `ブロックが足りない！これは${cost}ブロックいるよ — まずもんだいに答えてね`,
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
const ALBUM_KEY = "belajarngaji:v2:mosque-album";
const ALBUM_MAX = 3;

/* Gentle winter snow over the island (Dec–Feb only): [x, startY, radius,
   fall seconds, delay seconds, static y offset for reduced-motion].
   Pure SVG circles reusing the Dekorasi snow-fall CSS — no images,
   negligible cost on a phone. Winter sky/nature only. */
const ISLAND_SNOWFLAKES: [number, number, number, number, number, number][] = [
  [36, 8, 3.2, 8.4, -1.2, 40], [84, 44, 2.4, 10, -5.4, 120], [128, 4, 3.8, 9, -3.1, 70],
  [172, 58, 2.2, 10.6, -7.8, 150], [214, 12, 3.4, 8.8, -0.6, 50], [256, 66, 2.6, 10.2, -6.2, 130],
  [298, 6, 3.6, 9.4, -4.4, 90], [340, 52, 2.3, 11, -2.5, 165], [382, 16, 3.1, 8.2, -8.6, 60],
  [424, 72, 2.7, 9.8, -1.9, 140], [466, 8, 3.5, 9.2, -5.9, 80], [508, 48, 2.5, 10.4, -8.1, 175],
  [550, 14, 2.9, 9.6, -6.7, 105], [592, 62, 2.4, 10.8, -3.8, 150], [618, 6, 3.3, 8.6, -0.2, 35],
  [58, 118, 2.8, 10, -4.9, 70], [322, 124, 3, 9, -2.1, 110], [574, 128, 2.2, 11.2, -7.2, 60],
];

const PIECE_TYPES: PieceType[] = ["cube", "dome", "crescent", "door", "window", "minaret"];
/* Only ever restore shapes this game itself could have saved: known piece
   types, plain hex colours, on-island squares, at most 6 high. */
function sanitizeStacks(raw: unknown): Record<string, Piece[]> {
  const out: Record<string, Piece[]> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const [x, y] = k.split(",").map(Number);
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x >= COLS || y < 0 || y >= ROWS || !Array.isArray(v)) continue;
    const stack = v
      .filter((p): p is Piece => !!p && typeof p === "object"
        && PIECE_TYPES.includes((p as Piece).type)
        && typeof (p as Piece).color === "string" && /^#[0-9A-Fa-f]{6}$/.test((p as Piece).color))
      .slice(0, 6)
      .map((p) => ({ type: p.type, color: p.color }));
    if (stack.length > 0) out[k] = stack;
  }
  return out;
}
const cloneStacks = (st: Record<string, Piece[]>) =>
  Object.fromEntries(Object.entries(st).filter(([, v]) => v.length > 0).map(([k, v]) => [k, v.map((p) => ({ ...p }))]));
const stacksValue = (st: Record<string, Piece[]>) =>
  Object.values(st).flat().reduce((sum, p) => sum + COST[p.type], 0);

function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}
const key = (x: number, y: number) => `${x},${y}`;

/* Camera rotation: display coordinates for each of the 4 view angles. */
function toDisplay(x: number, y: number, rot: number): { dx: number; dy: number } {
  switch (rot % 4) {
    case 1: return { dx: ROWS - 1 - y, dy: x };
    case 2: return { dx: COLS - 1 - x, dy: ROWS - 1 - y };
    case 3: return { dx: y, dy: COLS - 1 - x };
    default: return { dx: x, dy: y };
  }
}
const projDisplay = (dx: number, dy: number) => ({ px: OX + (dx - dy) * (TW / 2), py: OY + (dx + dy) * (TH / 2) });
function proj(x: number, y: number, rot: number) {
  const { dx, dy } = toDisplay(x, y, rot);
  return projDisplay(dx, dy);
}

function textureFor(color: string): Texture {
  return MATERIALS.find((m) => m.color === color)?.texture ?? "speckle";
}

/** Point inside a cube side face. u: across (0..1), v: down (0..1). */
function facePoint(side: "left" | "right", cx: number, bottomY: number, w: number, h: number, u: number, v: number) {
  const th = w / 2, topY = bottomY - h;
  if (side === "left") {
    // A top-left, B top-centre, D bottom-left
    return { x: cx - w / 2 + u * (w / 2), y: topY + u * (th / 2) + v * (h - th / 2) };
  }
  // A top-centre, B top-right, D bottom-centre
  return { x: cx + u * (w / 2), y: topY + th / 2 - u * (th / 2) + v * (h - th / 2) };
}
function topPoint(cx: number, bottomY: number, w: number, h: number, u: number, v: number) {
  const topY = bottomY - h;
  return { x: cx + (u - v) * (w / 2), y: topY - w / 4 + (u + v) * (w / 4) };
}

const SPECKLES: [number, number][] = [[0.18, 0.28], [0.44, 0.64], [0.68, 0.34], [0.84, 0.76], [0.3, 0.86], [0.58, 0.52]];

/** One voxel cube with a pixel-ish material texture. (cx, bottomY) = centre of its bottom diamond. */
function Cube({ cx, bottomY, w = TW, h = CH, color, texture }: { cx: number; bottomY: number; w?: number; h?: number; color: string; texture?: Texture }) {
  const tex = texture ?? textureFor(color);
  const th = w / 2, topY = bottomY - h;
  const isGrass = tex === "grass";
  const topFill = isGrass ? "#79D95F" : shade(color, 1.16);
  const leftFill = isGrass ? "#8A5A33" : shade(color, 0.94);
  const rightFill = isGrass ? "#6E4525" : shade(color, 0.74);
  const line = isGrass ? "rgba(0,0,0,0.22)" : shade(color, 0.68);
  const speck = isGrass ? "rgba(0,0,0,0.25)" : shade(color, 0.8);

  const sideDetails = (side: "left" | "right") => {
    const els: React.ReactNode[] = [];
    const P = (u: number, v: number) => facePoint(side, cx, bottomY, w, h, u, v);
    if (tex === "brick" || tex === "tile" || tex === "planks") {
      const rows = tex === "planks" ? [0.25, 0.5, 0.75] : [0.34, 0.67];
      rows.forEach((v, i) => {
        const a = P(0, v), b = P(1, v);
        els.push(<line key={`r${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={line} strokeWidth="1.6" opacity="0.65" />);
      });
      if (tex !== "planks") {
        const cols = tex === "tile" ? [0.34, 0.67] : [0.5];
        cols.forEach((u, i) => {
          const a = P(u, 0), b = P(u, 1);
          els.push(<line key={`c${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={line} strokeWidth="1.6" opacity="0.55" />);
        });
        if (tex === "brick") {
          [[0.25, 0, 0.34], [0.75, 0, 0.34], [0.5, 0.34, 0.67], [0.25, 0.67, 1], [0.75, 0.67, 1]].forEach(([u, v0, v1], i) => {
            const a = P(u, v0), b = P(u, v1);
            els.push(<line key={`b${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={line} strokeWidth="1.6" opacity="0.55" />);
          });
        }
      }
    }
    if (tex === "gold") {
      const pts = [P(0.12, 0.14), P(0.88, 0.14), P(0.88, 0.86), P(0.12, 0.86)];
      els.push(<polygon key="inset" points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={line} strokeWidth="2" opacity="0.7" />);
    }
    if (isGrass) {
      // green fringe hanging over the dirt
      const pts = [P(0, 0), P(1, 0), P(1, 0.2), P(0.78, 0.34), P(0.55, 0.2), P(0.32, 0.36), P(0, 0.22)];
      els.push(<polygon key="fringe" points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill={side === "left" ? "#5FB84A" : "#4CA53B"} />);
    }
    SPECKLES.forEach(([u, v], i) => {
      if (isGrass && v < 0.4) return;
      const p = P(u, v);
      els.push(<rect key={`s${i}`} x={p.x - 2} y={p.y - 2} width="4" height="4" fill={speck} opacity={tex === "wool" ? 0.4 : 0.55} />);
    });
    return <g key={side}>{els}</g>;
  };

  return (
    <g>
      <polygon points={`${cx - w / 2},${topY} ${cx},${topY + th / 2} ${cx},${bottomY} ${cx - w / 2},${bottomY - th / 2}`} fill={leftFill} stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
      <polygon points={`${cx + w / 2},${topY} ${cx},${topY + th / 2} ${cx},${bottomY} ${cx + w / 2},${bottomY - th / 2}`} fill={rightFill} stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
      {sideDetails("left")}
      {sideDetails("right")}
      <polygon points={`${cx},${topY - th / 2} ${cx + w / 2},${topY} ${cx},${topY + th / 2} ${cx - w / 2},${topY}`} fill={topFill} stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
      {SPECKLES.slice(0, 4).map(([u, v], i) => {
        const p = topPoint(cx, bottomY, w, h, u, v);
        return <rect key={`t${i}`} x={p.x - 2} y={p.y - 1.5} width="4" height="3" fill={isGrass ? "#4CA53B" : shade(color, 0.88)} opacity="0.6" />;
      })}
    </g>
  );
}

function archPath(side: "left" | "right", cx: number, bottomY: number, u0: number, u1: number, vTop: number, vBottom: number) {
  const P = (u: number, v: number) => facePoint(side, cx, bottomY, TW, CH, u, v);
  const a = P(u0, vBottom), b = P(u0, vTop + 0.18), c = P((u0 + u1) / 2, vTop), d = P(u1, vTop + 0.18), e = P(u1, vBottom);
  return `M${a.x},${a.y} L${b.x},${b.y} Q${c.x},${c.y - 4} ${d.x},${d.y} L${e.x},${e.y} Z`;
}

function PieceArt({ piece, cx, bottomY }: { piece: Piece; cx: number; bottomY: number }) {
  switch (piece.type) {
    case "cube":
      return <Cube cx={cx} bottomY={bottomY} color={piece.color} />;
    case "door": {
      const knob = facePoint("right", cx, bottomY, TW, CH, 0.62, 0.62);
      return (<g>
        <Cube cx={cx} bottomY={bottomY} color={piece.color} texture="brick" />
        <path d={archPath("right", cx, bottomY, 0.26, 0.74, 0.08, 1)} fill="#8A5A33" stroke="#6E4525" strokeWidth="2.4" />
        <path d={archPath("right", cx, bottomY, 0.36, 0.64, 0.2, 0.96)} fill="#A9713F" />
        <circle cx={knob.x} cy={knob.y} r="2.6" fill="#FFD66E" stroke="#B8860B" strokeWidth="1" />
      </g>);
    }
    case "window":
      return (<g>
        <Cube cx={cx} bottomY={bottomY} color={piece.color} texture="smooth" />
        {(["left", "right"] as const).map((side) => {
          const vLineA = facePoint(side, cx, bottomY, TW, CH, 0.5, 0.16);
          const vLineB = facePoint(side, cx, bottomY, TW, CH, 0.5, 0.8);
          const hLineA = facePoint(side, cx, bottomY, TW, CH, 0.28, 0.52);
          const hLineB = facePoint(side, cx, bottomY, TW, CH, 0.72, 0.52);
          return (<g key={side}>
            <path d={archPath(side, cx, bottomY, 0.26, 0.74, 0.1, 0.82)} fill="#9ADCF7" stroke="#E9B949" strokeWidth="2.6" />
            <line x1={vLineA.x} y1={vLineA.y} x2={vLineB.x} y2={vLineB.y} stroke="#E9B949" strokeWidth="2" />
            <line x1={hLineA.x} y1={hLineA.y} x2={hLineB.x} y2={hLineB.y} stroke="#E9B949" strokeWidth="2" />
          </g>);
        })}
      </g>);
    case "dome": {
      /* Isometric onion dome on a faceted drum. Heights: drum top
         bottomY-46, dome point bottomY-80, crescent top ≈ bottomY-94
         (same as before, so stacking offsets still fit). */
      const B = bottomY;
      const drumTop = B - 46, drumBot = B - 36; // ellipse centres, rx 23 ry 11
      const facet = (x0: number, y0: number, x1: number, y1: number) =>
        `${cx + x0},${drumTop + y0} ${cx + x1},${drumTop + y1} ${cx + x1},${drumBot + y1} ${cx + x0},${drumBot + y0}`;
      return (<g>
        <Cube cx={cx} bottomY={B} color="#FFFFFF" texture="smooth" />
        {/* drum: faceted cylinder, lighter left / darker right */}
        <polygon points={facet(-23, 0, -16.3, 7.8)} fill="#EAF6F3" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        <polygon points={facet(-16.3, 7.8, 0, 11)} fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        <polygon points={facet(0, 11, 16.3, 7.8)} fill="#D8ECE8" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        <polygon points={facet(16.3, 7.8, 23, 0)} fill="#BCDCD6" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        {/* little arched windows around the drum front */}
        {[-11, 11].map((dx) => (
          <path key={dx} d={`M${cx + dx - 3.4},${B - 28} L${cx + dx - 3.4},${B - 33} Q${cx + dx},${B - 36.8} ${cx + dx + 3.4},${B - 33} L${cx + dx + 3.4},${B - 28} Z`}
            fill="#9ADCF7" stroke="#E9B949" strokeWidth="1.6" />
        ))}
        {/* gold trim along drum base + top rim */}
        <path d={`M${cx - 23},${drumBot} A23,11 0 0 0 ${cx + 23},${drumBot}`} fill="none" stroke="#E9B949" strokeWidth="2.2" />
        <ellipse cx={cx} cy={drumTop} rx="23" ry="11" fill={shade(piece.color, 1.18)} stroke={shade(piece.color, 0.72)} strokeWidth="1.6" />
        {/* onion dome: bulging profile to a point, split left/right shading */}
        <path d={`M${cx},${B - 80} C${cx - 5},${B - 76} ${cx - 18},${B - 71} ${cx - 23.5},${B - 60} C${cx - 25.5},${B - 52} ${cx - 24},${B - 48} ${cx - 23},${drumTop} A23,11 0 0 0 ${cx},${drumTop + 11} C${cx - 1.2},${B - 52} ${cx - 1.2},${B - 68} ${cx},${B - 80} Z`}
          fill={shade(piece.color, 1.08)} stroke={shade(piece.color, 0.7)} strokeWidth="1.8" strokeLinejoin="round" />
        <path d={`M${cx},${B - 80} C${cx + 5},${B - 76} ${cx + 18},${B - 71} ${cx + 23.5},${B - 60} C${cx + 25.5},${B - 52} ${cx + 24},${B - 48} ${cx + 23},${drumTop} A23,11 0 0 1 ${cx},${drumTop + 11} C${cx + 1.2},${B - 52} ${cx + 1.2},${B - 68} ${cx},${B - 80} Z`}
          fill={shade(piece.color, 0.78)} stroke={shade(piece.color, 0.7)} strokeWidth="1.8" strokeLinejoin="round" />
        {/* subtle vertical ribs following the onion profile */}
        {[-16, -8, 8, 16].map((dx) => (
          <path key={dx} d={`M${cx + dx * 0.18},${B - 77} C${cx + dx * 0.85},${B - 70} ${cx + dx * 1.18},${B - 60} ${cx + dx * 1.08},${B - 50} C${cx + dx},${B - 44} ${cx + dx * 0.92},${B - 40} ${cx + dx * 0.88},${B - 37.5}`}
            fill="none" stroke={shade(piece.color, dx < 0 ? 0.82 : 0.62)} strokeWidth="1.5" opacity="0.55" />
        ))}
        <path d={`M${cx - 17},${B - 62} C${cx - 14},${B - 69} ${cx - 8},${B - 74} ${cx - 4},${B - 76.5}`} stroke="#ffffff" strokeWidth="3.6" fill="none" strokeLinecap="round" opacity="0.6" />
        {/* gold finial: rod, two balls, crescent (top ≈ B-94) */}
        <line x1={cx} y1={B - 79} x2={cx} y2={B - 88} stroke="#E9B949" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx={cx} cy={B - 83.5} r="2.7" fill="#FFD66E" stroke="#C99327" strokeWidth="1" />
        <circle cx={cx} cy={B - 87.5} r="1.9" fill="#FFD66E" stroke="#C99327" strokeWidth="0.9" />
        <path d={`M${cx + 4.2},${B - 94} a6.2,6.2 0 1,0 3.6,8.8 a5,5 0 1,1 -3.6,-8.8 Z`} fill="#FFD66E" stroke="#E9B949" strokeWidth="1" />
      </g>);
    }
    case "minaret": {
      /* Tapered isometric shaft + railed balcony + lantern + teal cap.
         Cap point bottomY-84, crescent top ≈ bottomY-95 (as before). */
      const B = bottomY;
      const teal = "#35B8A8";
      const posts: React.ReactNode[] = [];
      for (let i = 0; i <= 4; i++) {
        const t = i / 4;
        // railing posts along balcony front-left and front-right edges
        const lx = cx - 20 + 20 * t, ly = B - 50 + 10 * t;
        const rx = cx + 20 * t, ry = B - 40 - 10 * t;
        posts.push(<line key={`l${i}`} x1={lx} y1={ly} x2={lx} y2={ly - 6} stroke="#C99327" strokeWidth="1.7" strokeLinecap="round" />);
        posts.push(<line key={`r${i}`} x1={rx} y1={ry} x2={rx} y2={ry - 6} stroke="#C99327" strokeWidth="1.7" strokeLinecap="round" />);
      }
      return (<g>
        {/* plinth */}
        <Cube cx={cx} bottomY={B} w={42} h={9} color={teal} texture="tile" />
        {/* tapered shaft: left face lighter, right face darker */}
        <polygon points={`${cx - 18},${B - 14} ${cx},${B - 5} ${cx},${B - 46} ${cx - 14},${B - 53}`} fill="#FFFFFF" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        <polygon points={`${cx},${B - 5} ${cx + 18},${B - 14} ${cx + 14},${B - 53} ${cx},${B - 46}`} fill="#DCEDEA" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        {/* teal band near the top of the shaft */}
        <polygon points={`${cx - 14.9},${B - 44.4} ${cx},${B - 37} ${cx},${B - 41.9} ${cx - 14.4},${B - 49.1}`} fill={shade(teal, 1.05)} />
        <polygon points={`${cx},${B - 37} ${cx + 14.9},${B - 44.4} ${cx + 14.4},${B - 49.1} ${cx},${B - 41.9}`} fill={shade(teal, 0.78)} />
        {/* arched windows on both shaft faces */}
        <path d={`M${cx - 11.5},${B - 22} L${cx - 11.5},${B - 30} Q${cx - 8},${B - 34.5} ${cx - 4.5},${B - 31.5} L${cx - 4.5},${B - 23.8} Z`} fill="#9ADCF7" stroke="#E9B949" strokeWidth="1.6" />
        <path d={`M${cx + 4.5},${B - 23.8} L${cx + 4.5},${B - 31.5} Q${cx + 8},${B - 34.5} ${cx + 11.5},${B - 30} L${cx + 11.5},${B - 22} Z`} fill="#7EC8F7" stroke="#E9B949" strokeWidth="1.6" />
        {/* balcony (serefe): platform with shaded underside + railing */}
        <polygon points={`${cx - 20},${B - 50} ${cx},${B - 40} ${cx},${B - 35} ${cx - 20},${B - 45}`} fill={shade(teal, 0.92)} stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        <polygon points={`${cx},${B - 40} ${cx + 20},${B - 50} ${cx + 20},${B - 45} ${cx},${B - 35}`} fill={shade(teal, 0.7)} stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        <polygon points={`${cx},${B - 60} ${cx + 20},${B - 50} ${cx},${B - 40} ${cx - 20},${B - 50}`} fill={shade(teal, 1.18)} stroke={shade(teal, 0.72)} strokeWidth="1.4" />
        {posts}
        <polyline points={`${cx - 20},${B - 56} ${cx},${B - 46} ${cx + 20},${B - 56}`} fill="none" stroke="#E9B949" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* lantern section with arched openings */}
        <polygon points={`${cx - 11},${B - 56} ${cx},${B - 50.5} ${cx},${B - 64} ${cx - 11},${B - 69.5}`} fill="#FFFFFF" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        <polygon points={`${cx},${B - 50.5} ${cx + 11},${B - 56} ${cx + 11},${B - 69.5} ${cx},${B - 64}`} fill="#DCEDEA" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        <path d={`M${cx - 8.2},${B - 57.5} L${cx - 8.2},${B - 63.5} Q${cx - 5.5},${B - 67} ${cx - 2.8},${B - 64.8} L${cx - 2.8},${B - 58.8} Z`} fill="#9ADCF7" stroke="#E9B949" strokeWidth="1.4" />
        <path d={`M${cx + 2.8},${B - 58.8} L${cx + 2.8},${B - 64.8} Q${cx + 5.5},${B - 67} ${cx + 8.2},${B - 63.5} L${cx + 8.2},${B - 57.5} Z`} fill="#7EC8F7" stroke="#E9B949" strokeWidth="1.4" />
        {/* conical/onion cap, left/right shading, gold finial + crescent */}
        <ellipse cx={cx} cy={B - 68} rx="15" ry="7.5" fill={shade(teal, 1.18)} stroke={shade(teal, 0.72)} strokeWidth="1.4" />
        <path d={`M${cx},${B - 84} C${cx - 4},${B - 80.5} ${cx - 12},${B - 76} ${cx - 14.6},${B - 70.5} C${cx - 15.4},${B - 68.5} ${cx - 15.2},${B - 68} ${cx - 15},${B - 68} A15,7.5 0 0 0 ${cx},${B - 60.5} C${cx - 1},${B - 68} ${cx - 1},${B - 77} ${cx},${B - 84} Z`}
          fill={shade(teal, 1.08)} stroke={shade(teal, 0.7)} strokeWidth="1.6" strokeLinejoin="round" />
        <path d={`M${cx},${B - 84} C${cx + 4},${B - 80.5} ${cx + 12},${B - 76} ${cx + 14.6},${B - 70.5} C${cx + 15.4},${B - 68.5} ${cx + 15.2},${B - 68} ${cx + 15},${B - 68} A15,7.5 0 0 1 ${cx},${B - 60.5} C${cx + 1},${B - 68} ${cx + 1},${B - 77} ${cx},${B - 84} Z`}
          fill={shade(teal, 0.78)} stroke={shade(teal, 0.7)} strokeWidth="1.6" strokeLinejoin="round" />
        <path d={`M${cx - 10.5},${B - 72} C${cx - 8},${B - 77} ${cx - 4.5},${B - 80.5} ${cx - 2.5},${B - 82}`} stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
        <line x1={cx} y1={B - 83} x2={cx} y2={B - 89} stroke="#E9B949" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx={cx} cy={B - 86.5} r="2.4" fill="#FFD66E" stroke="#C99327" strokeWidth="1" />
        <path d={`M${cx + 3.8},${B - 95} a5.6,5.6 0 1,0 3.2,8 a4.5,4.5 0 1,1 -3.2,-8 Z`} fill="#FFD66E" stroke="#E9B949" strokeWidth="1" />
      </g>);
    }
    case "crescent":
      return (<g>
        <line x1={cx} y1={bottomY} x2={cx} y2={bottomY - 14} stroke="#E9B949" strokeWidth="3.4" />
        <path d={`M${cx + 8},${bottomY - 33} a11,11 0 1,0 6,16 a8.8,8.8 0 1,1 -6,-16 Z`} fill="#FFD66E" stroke="#E9B949" strokeWidth="1.6" />
      </g>);
  }
}

/* Tiny album preview: plain 3-face cubes (no texture speckles) so three
   photos stay light on a phone; special pieces reuse the real art. */
function MosquePreview({ stacks }: { stacks: Record<string, Piece[]> }) {
  const cells: { x: number; y: number }[] = [];
  for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) cells.push({ x, y });
  cells.sort((a, b) => a.x + a.y - (b.x + b.y) || a.x - b.x);
  return (
    <svg viewBox="0 0 640 560" className="block h-auto w-full" aria-hidden="true">
      <rect width="640" height="560" fill="#DFF4FF" />
      <rect x="484" y="54" width="44" height="44" fill="#FFD66E" stroke="#F5B81E" strokeWidth="4" />
      {cells.map(({ x, y }) => {
        const { px, py } = proj(x, y, 0);
        return (
          <polygon key={`g${x}-${y}`}
            points={`${px},${py - TH / 2} ${px + TW / 2},${py} ${px},${py + TH / 2} ${px - TW / 2},${py}`}
            fill={(x + y) % 2 === 0 ? "#79D95F" : "#68C94E"} stroke="rgba(0,0,0,0.14)" />
        );
      })}
      {cells.map(({ x, y }) => {
        const stack = stacks[key(x, y)] ?? [];
        const { px, py } = proj(x, y, 0);
        const offs = stackOffsets(stack);
        return (
          <g key={`p${x}-${y}`}>
            {stack.map((piece, i) => piece.type === "cube" ? (
              <g key={i}>
                <polygon points={`${px - TW / 2},${py - offs[i] - CH} ${px},${py - offs[i] - CH + TH / 2} ${px},${py - offs[i]} ${px - TW / 2},${py - offs[i] - TH / 2}`} fill={shade(piece.color, 0.94)} />
                <polygon points={`${px + TW / 2},${py - offs[i] - CH} ${px},${py - offs[i] - CH + TH / 2} ${px},${py - offs[i]} ${px + TW / 2},${py - offs[i] - TH / 2}`} fill={shade(piece.color, 0.74)} />
                <polygon points={`${px},${py - offs[i] - CH - TH / 2} ${px + TW / 2},${py - offs[i] - CH} ${px},${py - offs[i] - CH + TH / 2} ${px - TW / 2},${py - offs[i] - CH}`} fill={shade(piece.color, 1.16)} />
              </g>
            ) : (
              <PieceArt key={i} piece={piece} cx={px} bottomY={py - offs[i]} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function PickaxeIcon() {
  return (
    <svg viewBox="-24 -24 48 48" className="h-11 w-11" aria-hidden="true">
      <path d="M-4,18 L8,-6" stroke="#8A5A33" strokeWidth="6" strokeLinecap="round" />
      <path d="M-18,-12 Q0,-22 18,-10 Q8,-12 4,-4 L-2,-8 Q-10,-14 -18,-12 Z" fill="#C7D2DE" stroke="#7C8DA0" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function BuildMosqueGame() {
  const { locale } = useLocale();
  const t = T[locale];
  /* Winter-sky island in Dec–Feb: snow-dusted grass, pale hills, gentle
     falling snow. Seasonal nature only — building rules unchanged. */
  const winterMonth = new Date().getMonth();
  const winter = winterMonth === 11 || winterMonth <= 1;
  const [stacks, setStacks] = useState<Record<string, Piece[]>>({});
  const [blocks, setBlocks] = useState(0);
  const [earnOpen, setEarnOpen] = useState(false);
  const [sel, setSel] = useState<{ type: PieceType; color: string }>({ type: "cube", color: MATERIALS[1].color });
  const [eraser, setEraser] = useState(false);
  const [rot, setRot] = useState(0);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [lastKey, setLastKey] = useState<string | null>(null);
  const [hint, setHint] = useState<HintState>({ kind: "start" });
  const [celebrated, setCelebrated] = useState(false);
  const [album, setAlbum] = useState<MosqueSnapshot[] | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);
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
    try {
      const rawAlbum = window.localStorage.getItem(ALBUM_KEY);
      const parsed = rawAlbum ? (JSON.parse(rawAlbum) as MosqueSnapshot[]) : [];
      setAlbum(Array.isArray(parsed)
        ? parsed.filter((sn) => sn && typeof sn.id === "number").slice(0, ALBUM_MAX)
            .map((sn) => ({ id: sn.id, stacks: sanitizeStacks(sn.stacks) }))
            .filter((sn) => Object.keys(sn.stacks).length > 0)
        : []);
    } catch { setAlbum([]); }
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify({ stacks, blocks })); } catch { /* ignore */ }
  }, [stacks, blocks]);
  useEffect(() => {
    if (album === null) return;
    try { window.localStorage.setItem(ALBUM_KEY, JSON.stringify(album)); } catch { /* ignore */ }
  }, [album]);

  const counts = useMemo(() => {
    const c: Record<PieceType, number> = { cube: 0, dome: 0, crescent: 0, door: 0, window: 0, minaret: 0 };
    Object.values(stacks).flat().forEach((p) => { c[p.type]++; });
    return c;
  }, [stacks]);
  const challengeDone = counts.dome >= 1 && counts.minaret >= 2 && counts.door >= 1;

  useEffect(() => {
    if (challengeDone && !celebrated) {
      setCelebrated(true);
      fireConfetti({ particleCount: 200, spread: 120, origin: { y: 0.4 }, colors: ["#7EC8F7", "#FFB7D5", "#FFD66E", "#35B8A8", "#ffffff"] });
      setHint({ kind: "celebrate" });
    }
    if (!challengeDone) setCelebrated(false);
  }, [challengeDone, celebrated]);

  const pushHistory = () => setHistory((h) => [...h.slice(-19), { stacks, blocks }]);

  const tapTile = (x: number, y: number) => {
    const k = key(x, y);
    const stack = stacks[k] ?? [];
    if (eraser) {
      if (stack.length === 0) return;
      pushHistory();
      const removed = stack[stack.length - 1];
      setStacks((s) => ({ ...s, [k]: stack.slice(0, -1) }));
      setBlocks((b) => b + COST[removed.type]);
      setLastKey(k);
      setHint({ kind: "broke" });
      return;
    }
    const nextStack = [...stack, { type: sel.type, color: sel.color }];
    const { py } = proj(x, y, rot);
    if (stack.length >= 6 || py - stackTop(nextStack) < 62) { setHint({ kind: "tooTall" }); return; }
    if (sel.type === "crescent" && stack.length === 0) { setHint({ kind: "crescentFirst" }); return; }
    if (stack[stack.length - 1]?.type === "crescent") { setHint({ kind: "topOnly" }); return; }
    const cost = COST[sel.type];
    if (blocks < cost) { setEarnOpen(true); setHint({ kind: "notEnough", cost }); return; }
    pushHistory();
    setBlocks((b) => b - cost);
    setStacks((s) => ({ ...s, [k]: nextStack }));
    setLastKey(k);
    setHint({ kind: "placed" });
  };

  const undo = () => {
    const prev = history[history.length - 1];
    if (!prev) { setHint({ kind: "noUndo" }); return; }
    setHistory((h) => h.slice(0, -1));
    setStacks(prev.stacks);
    setBlocks(prev.blocks);
    setHint({ kind: "undo" });
  };

  const rotate = (dir: 1 | -1) => {
    setRot((r) => (r + dir + 4) % 4);
    setHint({ kind: "rotated" });
  };

  const saveSnapshot = () => {
    if (Object.values(stacks).every((s) => s.length === 0)) { setHint({ kind: "albumEmptySave" }); return; }
    setAlbum((prev) => [{ id: Date.now(), stacks: cloneStacks(stacks) }, ...(prev ?? [])].slice(0, ALBUM_MAX));
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2500);
    setHint({ kind: "saved" });
  };

  /* Restoring settles the block difference, so a photo can never mint free
     blocks: a bigger mosque uses the missing blocks (answer first if the
     bag is short), a smaller one refunds the extra. */
  const loadSnapshot = (sn: MosqueSnapshot) => {
    const clean = sanitizeStacks(sn.stacks);
    const diff = stacksValue(clean) - stacksValue(stacks);
    if (diff > blocks) { setEarnOpen(true); setHint({ kind: "notEnough", cost: diff }); return; }
    pushHistory();
    setBlocks((b) => b - diff);
    setStacks(clean);
    setLastKey(null);
    setHint({ kind: "restored" });
    window.scrollTo({ top: 0 });
  };

  const tiles: { x: number; y: number; dx: number; dy: number }[] = [];
  for (let x = 0; x < COLS; x++)
    for (let y = 0; y < ROWS; y++) {
      const { dx, dy } = toDisplay(x, y, rot);
      tiles.push({ x, y, dx, dy });
    }
  tiles.sort((a, b) => a.dx + a.dy - (b.dx + b.dy) || a.dx - b.dx);

  const dCols = rot % 2 === 1 ? ROWS : COLS;
  const dRows = rot % 2 === 1 ? COLS : ROWS;
  const plateTop = projDisplay(0, 0), plateRight = projDisplay(dCols - 1, 0);
  const plateBottom = projDisplay(dCols - 1, dRows - 1), plateLeft = projDisplay(0, dRows - 1);
  const islandDepth = 40;

  const selectedName = eraser
    ? t.eraserName
    : sel.type === "cube"
      ? (MATERIALS.find((m) => m.color === sel.color)?.name[locale] ?? t.hotbarTitle)
      : (SPECIALS.find((s) => s.type === sel.type)?.name[locale] ?? t.hotbarTitle);
  const selectedCost = eraser ? t.freeLabel : t.costLabel(COST[sel.type]);

  const slotClass = (active: boolean) =>
    `relative flex h-[80px] w-[62px] flex-col items-center justify-center gap-0.5 rounded-xl border-4 shadow-inner transition active:scale-95 ${
      active ? "border-amber-300 bg-slate-500 ring-4 ring-amber-200/70" : "border-slate-900 bg-slate-600"
    }`;

  return (
    <div className="flex flex-col gap-4 pb-20">
      <GameGuide gameId="bangun-masjid" title={{ id: "Bangun Masjid Blok", en: "Build a Block Mosque", ja: "ブロックモスク作り" }} steps={[{ icon: "⭐", text: { id: "Jawab soal untuk dapat +10 blok", en: "Answer a question to get +10 blocks", ja: "もんだいに答えて+10ブロックもらおう" } }, { icon: "🧱", text: { id: "Pilih blok di kotak bawah, ketuk rumput untuk memasang, ketuk lagi untuk menumpuk", en: "Pick a block in the bar below, tap the grass to place, tap again to stack", ja: "下のバーでブロックを選んで、草をタップして置こう。もう一度で積めるよ" } }, { icon: "🕌", text: { id: "Putar kamera dan selesaikan tantangan: kubah, menara, pintu!", en: "Rotate the camera and finish the challenge: dome, minaret, door!", ja: "カメラを回してチャレンジ完成：ドーム、ミナレット、ドア！" } }]} />
      <SurahGate gameId="bangun-masjid" />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0"><CloudPuppy size={64} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      <TokenBar balance={blocks} unit={t.tokenUnit} earnLabel={t.earnLabel} onEarnClick={() => setEarnOpen(true)} />

      <p className="text-center text-lg font-extrabold text-sky-800">{t.challengeLine}</p>
      <div className="flex flex-wrap gap-2">
        <ChallengePill done={counts.dome >= 1} label={t.pillDome} />
        <ChallengePill done={counts.minaret >= 2} label={t.pillMinaret(Math.min(2, counts.minaret))} />
        <ChallengePill done={counts.door >= 1} label={t.pillDoor} />
        {challengeDone && <span className="chip-token">{t.doneChip}</span>}
      </div>

      {/* VOXEL ISLAND */}
      <div className="card-cloud relative overflow-hidden p-2">
        <button type="button" aria-label={t.rotateLeft} onClick={() => rotate(-1)}
          className="absolute left-3 top-3 z-10 grid h-12 w-12 place-items-center rounded-full border-[3px] border-white bg-white/90 text-2xl font-extrabold text-sky-700 shadow active:scale-95">
          ⟲
        </button>
        <button type="button" aria-label={t.rotateRight} onClick={() => rotate(1)}
          className="absolute right-3 top-3 z-10 grid h-12 w-12 place-items-center rounded-full border-[3px] border-white bg-white/90 text-2xl font-extrabold text-sky-700 shadow active:scale-95">
          ⟳
        </button>
        <svg viewBox="0 0 640 560" className="block h-auto w-full select-none" role="application" aria-label={t.boardAria}>
          <defs>
            <linearGradient id="voxelSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={winter ? "#6FA8DC" : "#7ED0FF"} /><stop offset="65%" stopColor={winter ? "#DCEBFA" : "#DFF4FF"} /><stop offset="100%" stopColor={winter ? "#F4FAFF" : "#FFF3F8"} />
            </linearGradient>
          </defs>
          <rect width="640" height="560" fill="url(#voxelSky)" />
          {/* square sun + blocky clouds */}
          <rect x="484" y="54" width="44" height="44" fill="#FFD66E" stroke="#F5B81E" strokeWidth="4" />
          {winter && <rect x="480" y="46" width="52" height="12" rx="6" fill="#FFFFFF" />}
          <g fill="#ffffff" opacity="0.95">
            <rect x="56" y="52" width="92" height="24" /><rect x="76" y="34" width="52" height="24" />
            <rect x="338" y="30" width="76" height="20" /><rect x="356" y="16" width="40" height="20" />
            <rect x="150" y="104" width="64" height="18" opacity="0.8" />
          </g>
          {/* distant blocky hills */}
          <path d="M0,470 L90,470 L90,430 L180,430 L180,462 L300,462 L300,438 L430,438 L430,466 L540,466 L540,434 L640,434 L640,560 L0,560 Z" fill={winter ? "#DDEEDD" : "#A9E6C3"} />
          <path d="M0,512 L140,512 L140,486 L320,486 L320,508 L480,508 L480,484 L640,484 L640,560 L0,560 Z" fill={winter ? "#BFDCC8" : "#7ED8A8"} />

          {/* island dirt sides */}
          <polygon points={`${plateRight.px + TW / 2},${plateRight.py} ${plateBottom.px},${plateBottom.py + TH / 2} ${plateBottom.px},${plateBottom.py + TH / 2 + islandDepth} ${plateRight.px + TW / 2},${plateRight.py + islandDepth}`} fill="#7A4E27" />
          <polygon points={`${plateLeft.px - TW / 2},${plateLeft.py} ${plateBottom.px},${plateBottom.py + TH / 2} ${plateBottom.px},${plateBottom.py + TH / 2 + islandDepth} ${plateLeft.px - TW / 2},${plateLeft.py + islandDepth}`} fill="#96622F" />
          {SPECKLES.map(([u, v], i) => (
            <rect key={`dirt${i}`} x={plateLeft.px + u * (plateBottom.px - plateLeft.px) - 3} y={plateLeft.py + 12 + v * 26} width="6" height="6" fill="rgba(0,0,0,0.25)" />
          ))}
          {SPECKLES.map(([u, v], i) => (
            <rect key={`dirtR${i}`} x={plateBottom.px + u * (plateRight.px - plateBottom.px) - 3} y={plateRight.py + 14 + v * 26} width="6" height="6" fill="rgba(0,0,0,0.3)" />
          ))}

          {/* grass tiles + sand path + suggested mosque footprint */}
          {tiles.map(({ x, y }) => {
            const { px, py } = proj(x, y, rot);
            const isPath = (x === 3 || x === 4) && y >= 4;
            const inFootprint = x >= 2 && x <= 5 && y >= 1 && y <= 3;
            return (
              <g key={`t${x}-${y}`}>
                <polygon
                  points={`${px},${py - TH / 2} ${px + TW / 2},${py} ${px},${py + TH / 2} ${px - TW / 2},${py}`}
                  fill={isPath
                    ? (winter ? ((x + y) % 2 === 0 ? "#EFE3C2" : "#E6D6AE") : ((x + y) % 2 === 0 ? "#E7D29A" : "#DCC284"))
                    : winter
                      ? ((x + y) % 2 === 0 ? "#A9DDB4" : "#EAF6EE")
                      : ((x + y) % 2 === 0 ? "#79D95F" : "#68C94E")}
                  stroke={inFootprint ? "#ffffff" : "rgba(0,0,0,0.14)"}
                  strokeWidth={inFootprint ? 2 : 1}
                  strokeDasharray={inFootprint ? "5 4" : undefined}
                />
                {winter && !isPath && (x * 5 + y * 7) % 4 === 0 && (
                  <g fill="#FFFFFF" opacity="0.9">
                    <ellipse cx={px - 7} cy={py + 1} rx="10" ry="3.5" />
                    <ellipse cx={px + 8} cy={py - 3} rx="7" ry="2.8" />
                  </g>
                )}
                {!winter && !isPath && (x * 7 + y * 3) % 5 === 0 && (
                  <g fill="#4CA53B">
                    <rect x={px - 8} y={py - 3} width="4" height="4" />
                    <rect x={px + 5} y={py + 2} width="4" height="4" />
                  </g>
                )}
              </g>
            );
          })}

          {/* stacks back-to-front */}
          {tiles.map(({ x, y }) => {
            const stack = stacks[key(x, y)] ?? [];
            const { px, py } = proj(x, y, rot);
            const offs = stackOffsets(stack);
            return (
              <g key={`s${x}-${y}`}>
                {stack.map((piece, i) => (
                  <g key={i} className="pop-place"><PieceArt piece={piece} cx={px} bottomY={py - offs[i]} /></g>
                ))}
              </g>
            );
          })}

          {winter && (
            <g pointerEvents="none" aria-hidden="true">
              {ISLAND_SNOWFLAKES.map(([x, y, r, dur, delay, stillY], i) => (
                <circle key={`snow${i}`} cx={x} cy={y} r={r} fill="#FFFFFF" className="snowflake-fall"
                  style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s`, ["--snow-y" as string]: `${stillY}px` } as React.CSSProperties} />
              ))}
            </g>
          )}

          {/* big tap targets: whole column, front columns win */}
          {tiles.map(({ x, y }) => {
            const k = key(x, y);
            const stack = stacks[k] ?? [];
            const { px, py } = proj(x, y, rot);
            const cy = py - stackTop(stack);
            return (
              <polygon
                key={`c${x}-${y}`}
                points={`${px},${cy - TH / 2} ${px + TW / 2},${cy} ${px + TW / 2},${py} ${px},${py + TH / 2} ${px - TW / 2},${py} ${px - TW / 2},${cy}`}
                fill="transparent"
                style={{ cursor: "pointer" }}
                onClick={() => tapTile(x, y)}
              >
                <title>{t.tileTitle(x + 1, y + 1)}</title>
              </polygon>
            );
          })}
        </svg>
        {winter && <p className="pb-1 pt-1 text-center text-base font-bold text-sky-700">{t.snowCaption}</p>}
      </div>

      <p className="mx-auto rounded-full bg-white/90 px-4 py-2 text-center text-base font-bold text-sky-800 shadow" aria-live="polite">{hintText(hint, t)}</p>

      {/* mode + undo */}
      <div className="flex gap-2">
        <button type="button" onClick={() => setEraser(false)}
          className={`min-h-12 flex-1 whitespace-nowrap rounded-full border-[3px] px-2 text-sm font-extrabold sm:text-base shadow transition active:scale-95 ${!eraser ? "border-emerald-300 bg-emerald-400 text-white" : "border-white bg-white/85 text-sky-800"}`}>
          🧱 {t.placeMode}
        </button>
        <button type="button" onClick={() => setEraser(true)}
          className={`min-h-12 flex-1 whitespace-nowrap rounded-full border-[3px] px-2 text-sm font-extrabold sm:text-base shadow transition active:scale-95 ${eraser ? "border-rose-300 bg-rose-400 text-white" : "border-white bg-white/85 text-sky-800"}`}>
          ⛏️ {t.breakMode}
        </button>
        <button type="button" onClick={undo}
          className="min-h-12 flex-1 whitespace-nowrap rounded-full border-[3px] border-white bg-white/85 px-2 text-sm font-extrabold sm:text-base text-sky-800 shadow transition active:scale-95">
          ↩️ {t.undoBtn}
        </button>
      </div>

      {/* HOTBAR */}
      <div className="rounded-[1.75rem] bg-slate-800/95 p-3 shadow-lg">
        <div className="flex items-baseline justify-between gap-2 px-1">
          <p className="text-base font-extrabold text-white">{t.hotbarTitle}</p>
          <p className="truncate text-sm font-bold text-amber-200">{selectedName} · {selectedCost}</p>
        </div>
        <div className="tray-scroll no-scrollbar" style={{ gap: 8 }}>
          {MATERIALS.map((m) => (
            <button key={m.id} type="button" aria-label={m.name[locale]}
              onClick={() => { setSel({ type: "cube", color: m.color }); setEraser(false); }}
              className={slotClass(!eraser && sel.type === "cube" && sel.color === m.color)}>
              <svg viewBox="-34 -42 68 78" className="h-11 w-11" aria-hidden="true"><Cube cx={0} bottomY={18} w={52} h={30} color={m.color} texture={m.texture} /></svg>
              <span className="flex min-h-[20px] w-full items-start justify-center px-0.5 text-center text-[9px] font-extrabold leading-[1.05] text-white">{m.name[locale]}</span>
              <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-amber-300 px-1 text-[11px] font-extrabold text-amber-900 shadow">1</span>
            </button>
          ))}
          {SPECIALS.map((sp) => (
            <button key={sp.type} type="button" aria-label={sp.name[locale]}
              onClick={() => { setSel({ type: sp.type, color: sp.color }); setEraser(false); }}
              className={slotClass(!eraser && sel.type === sp.type)}>
              <svg viewBox="-34 -92 68 112" className="h-11 w-11" aria-hidden="true"><PieceArt piece={{ type: sp.type, color: sp.color }} cx={0} bottomY={16} /></svg>
              <span className="flex min-h-[20px] w-full items-start justify-center px-0.5 text-center text-[9px] font-extrabold leading-[1.05] text-white">{sp.name[locale]}</span>
              <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-amber-300 px-1 text-[11px] font-extrabold text-amber-900 shadow">{COST[sp.type]}</span>
            </button>
          ))}
          <button type="button" aria-label={t.eraserName} onClick={() => setEraser(true)} className={slotClass(eraser)}>
            <PickaxeIcon />
            <span className="flex min-h-[20px] w-full items-start justify-center px-0.5 text-center text-[9px] font-extrabold leading-[1.05] text-white">{t.eraserName}</span>
            <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-emerald-300 px-1 text-[11px] font-extrabold text-emerald-900 shadow">↩</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className="btn-candy flex-1"
          onClick={() => fireConfetti({ particleCount: 160, spread: 110, origin: { y: 0.45 }, colors: ["#7EC8F7", "#FFB7D5", "#FFD66E", "#35B8A8"] })}>
          {t.celebrateBtn}
        </button>
        <button type="button" className="btn-candy btn-candy-white flex-1"
          onClick={() => { if (Object.values(stacks).some((s) => s.length > 0)) pushHistory(); setStacks({}); setLastKey(null); setHint({ kind: "cleared" }); }}>
          {t.clearBtn}
        </button>
      </div>

      <section className="card-cloud p-4" aria-label={t.albumTitle}>
        <p className="text-lg font-extrabold text-sky-800">{t.albumTitle}</p>
        <button type="button" onClick={saveSnapshot} className="btn-candy btn-candy-pink mt-3 min-h-12 w-full px-5">{t.saveBtn}</button>
        {savedFlash && <p className="mt-2 text-center text-base font-extrabold text-teal-600" aria-live="polite">{t.hints.saved}</p>}
        {album && album.length > 0 ? (
          <>
            <p className="mt-2 text-sm font-semibold text-sky-900/60">{t.albumHint}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {album.map((sn, i) => (
                <div key={sn.id} className="relative">
                  <button type="button" onClick={() => loadSnapshot(sn)} aria-label={t.photoLabel(i + 1)}
                    className="block w-full overflow-hidden rounded-2xl ring-[3px] ring-white shadow transition active:scale-95">
                    <MosquePreview stacks={sn.stacks} />
                  </button>
                  <button type="button" aria-label={t.deletePhoto}
                    onClick={() => setAlbum((prev) => (prev ?? []).filter((x) => x.id !== sn.id))}
                    className="absolute -right-1 -top-1 grid h-11 w-11 place-items-center rounded-full bg-teal-400 text-base font-extrabold text-white shadow ring-2 ring-white active:scale-90">
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-2 text-base font-semibold text-sky-900/60">{t.albumEmpty}</p>
        )}
      </section>

      <EarnSheet open={earnOpen} rewardLabel={t.rewardLabel} onEarn={() => setBlocks((b) => b + 10)} onClose={() => setEarnOpen(false)} />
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
