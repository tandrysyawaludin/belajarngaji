"use client";

import { useEffect, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { EarnSheet, TokenBar } from "@/components/EarnSheet";
import { CloudPuppy } from "@/components/CloudPuppy";
import { GameGuide } from "@/components/GameGuide";
import { SurahGate } from "@/components/SurahGate";
import { useLocale } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/data/prophets";

/* Dekorasi Kamar Ngaji v2 — perspective room, hand-drawn SVG furniture,
   pointer-drag decorating. Answer-first: 1 token per new item / wallpaper. */

type Kind = "sajjadah" | "rehal" | "lamp" | "shelf" | "frame" | "plant" | "teddy" | "cushion" | "table" | "lights" | "snow" | "scarfcloud";

interface Placed { uid: number; kind: Kind; x: number; y: number }
interface WallDef { name: LocalizedText; a: string; b: string }

const WALLS: WallDef[] = [
  { name: { id: "Langit", en: "Sky", ja: "そら" }, a: "#D6F0FF", b: "#AEE3FF" },
  { name: { id: "Permen", en: "Candy", ja: "キャンディ" }, a: "#FFE3F0", b: "#FFC7DE" },
  { name: { id: "Mint", en: "Mint", ja: "ミント" }, a: "#DFF9EC", b: "#B7EDD2" },
  { name: { id: "Lilac", en: "Lilac", ja: "ライラック" }, a: "#EFE7FF", b: "#D9C8FF" },
  { name: { id: "Krim", en: "Cream", ja: "クリーム" }, a: "#FFF6DC", b: "#FFE9A8" },
  { name: { id: "Malam Salju", en: "Snowy Night", ja: "ゆきの夜" }, a: "#3D5A99", b: "#7FA8D9" },
];

const ITEMS: { kind: Kind; name: LocalizedText; s: number }[] = [
  { kind: "sajjadah", name: { id: "Sajjadah", en: "Prayer Mat", ja: "お祈りマット" }, s: 1.25 },
  { kind: "rehal", name: { id: "Rehal & Qur'an", en: "Rehal & Qur'an", ja: "レハール＆クルアーン" }, s: 1 },
  { kind: "lamp", name: { id: "Lampu Bulan", en: "Moon Lamp", ja: "月のランプ" }, s: 1 },
  { kind: "shelf", name: { id: "Rak Buku", en: "Bookshelf", ja: "本棚" }, s: 1 },
  { kind: "frame", name: { id: "Kaligrafi", en: "Calligraphy", ja: "カリグラフィー" }, s: 1 },
  { kind: "plant", name: { id: "Tanaman", en: "Plant", ja: "植物" }, s: 1 },
  { kind: "teddy", name: { id: "Boneka Beruang", en: "Teddy Bear", ja: "くまのぬいぐるみ" }, s: 1 },
  { kind: "cushion", name: { id: "Bantal Awan", en: "Cloud Pillow", ja: "雲のクッション" }, s: 1 },
  { kind: "table", name: { id: "Meja Bunga", en: "Flower Table", ja: "お花テーブル" }, s: 1 },
  { kind: "lights", name: { id: "Lampu Bintang", en: "Star Lights", ja: "星のライト" }, s: 1.15 },
  { kind: "snow", name: { id: "Gantungan Salju", en: "Snowflake Garland", ja: "雪のガーランド" }, s: 1.15 },
  { kind: "scarfcloud", name: { id: "Awan Bersyal", en: "Scarf Cloud", ja: "マフラーの雲" }, s: 1 },
];

type HintKey = "needToken" | "armed" | "placed" | "deleted" | "selected" | "wallNeedToken";

const T = {
  id: {
    title: "Dekorasi Kamar Ngaji",
    subtitle: "Jawab soal dulu, dapat token, lalu hias kamarmu sesukamu!",
    roomAria: "Kamar untuk didekorasi",
    snowCaption: "❄ Salju turun pelan-pelan di luar jendela!",
    trash: "Buang",
    armedBanner: (name: string) => `Ketuk tempat untuk menaruh ${name}`,
    selectedLabel: (name: string) => `${name} dipilih`,
    doneBtn: "Selesai",
    wallTitle: "Warna Dinding",
    tokenOne: "(1 token)",
    itemsTitle: "Pilih Barang",
    tokenPerItem: "(1 token per barang)",
    trayHint: "Seret barang untuk memindah - seret ke awan sampah untuk membuang",
    finishBtn: "Selesai — Lihat Kamar Cantikku",
    doneTitle: "Masya Allah, kamarnya cantik sekali!",
    doneText: "Kamar ini tersimpan otomatis. Besok bisa dihias lagi!",
    againBtn: "Hias Lagi",
    saveBtn: "📸 Simpan ke Album Kamarku",
    savedMsg: "Tersimpan di Album Kamarku! 📸",
    albumTitle: "📸 Album Kamarku",
    albumEmpty: "Belum ada foto kamar. Hias kamarmu, ketuk Selesai, lalu simpan fotonya di sini!",
    albumHint: "Ketuk foto untuk memakai kamar itu lagi.",
    photoLabel: (n: number) => `Foto kamar ${n}`,
    deletePhoto: "Hapus foto ini",
    tokenUnit: "Token",
    earnLabel: "Jawab untuk dapat Token",
    rewardLabel: "+1 Token",
    hints: {
      needToken: "Jawab dulu untuk dapat token ya!",
      armed: "Sekarang ketuk tempat di kamar untuk menaruhnya",
      placed: "Cantik! Seret barangnya kalau mau dipindah",
      deleted: "Sudah dibuang",
      selected: "Barang dipilih. Ketuk Buang untuk membuangnya, atau seret untuk memindah.",
      wallNeedToken: "Ganti warna dinding butuh 1 token — jawab dulu yuk!",
    } satisfies Record<HintKey, string>,
  },
  en: {
    title: "Decorate My Prayer Room",
    subtitle: "Answer questions, get tokens, then decorate your room however you like!",
    roomAria: "Room to decorate",
    snowCaption: "❄ Snow is falling gently outside the window!",
    trash: "Trash",
    armedBanner: (name: string) => `Tap a spot to place the ${name}`,
    selectedLabel: (name: string) => `${name} selected`,
    doneBtn: "Done",
    wallTitle: "Wall Color",
    tokenOne: "(1 token)",
    itemsTitle: "Pick an Item",
    tokenPerItem: "(1 token per item)",
    trayHint: "Drag an item to move it - drag it to the trash cloud to throw it away",
    finishBtn: "Done — See My Pretty Room",
    doneTitle: "Masha Allah, your room is so pretty!",
    doneText: "This room is saved automatically. You can decorate again tomorrow!",
    againBtn: "Decorate Again",
    saveBtn: "📸 Save to My Room Album",
    savedMsg: "Saved to My Room Album! 📸",
    albumTitle: "📸 My Room Album",
    albumEmpty: "No room photos yet. Decorate your room, tap Done, then save its photo here!",
    albumHint: "Tap a photo to use that room again.",
    photoLabel: (n: number) => `Room photo ${n}`,
    deletePhoto: "Delete this photo",
    tokenUnit: "Token",
    earnLabel: "Answer to get a Token",
    rewardLabel: "+1 Token",
    hints: {
      needToken: "Answer a question first to get a token!",
      armed: "Now tap a spot in the room to place it",
      placed: "Pretty! Drag the item if you want to move it",
      deleted: "Thrown away",
      selected: "Item selected. Tap Trash to throw it away, or drag to move it.",
      wallNeedToken: "Changing the wall color needs 1 token — answer a question first!",
    } satisfies Record<HintKey, string>,
  },
  ja: {
    title: "お祈りの部屋かざり",
    subtitle: "もんだいに答えてトークンをもらい、好きなように部屋をかざろう！",
    roomAria: "かざる部屋",
    snowCaption: "❄ 窓の外に雪がふわふわ降っているよ！",
    trash: "捨てる",
    armedBanner: (name: string) => `${name}を置くところをタップしてね`,
    selectedLabel: (name: string) => `${name}をえらんだよ`,
    doneBtn: "できた",
    wallTitle: "壁の色",
    tokenOne: "(1トークン)",
    itemsTitle: "アイテムをえらぶ",
    tokenPerItem: "(1トークンで1つ)",
    trayHint: "ドラッグで移動、いらないものはゴミ箱の雲へドラッグ",
    finishBtn: "できた — かわいい部屋を見て",
    doneTitle: "マシャアッラー、とってもかわいい部屋！",
    doneText: "この部屋は自動で保存されるよ。明日もかざれるよ！",
    againBtn: "もっとかざる",
    saveBtn: "📸 お部屋アルバムに保存",
    savedMsg: "お部屋アルバムに保存したよ！📸",
    albumTitle: "📸 わたしのお部屋アルバム",
    albumEmpty: "まだ写真がないよ。部屋をかざって「できた」をタップして、写真をここに保存しよう！",
    albumHint: "写真をタップすると、その部屋をまた使えるよ。",
    photoLabel: (n: number) => `お部屋の写真 ${n}`,
    deletePhoto: "この写真を消す",
    tokenUnit: "トークン",
    earnLabel: "答えてトークンゲット",
    rewardLabel: "+1 トークン",
    hints: {
      needToken: "まずもんだいに答えてトークンをもらおう！",
      armed: "部屋の置きたいところをタップしてね",
      placed: "かわいい！動かしたいときはドラッグしてね",
      deleted: "捨てたよ",
      selected: "アイテムをえらんだよ。「捨てる」をタップで捨てて、ドラッグで動かせるよ。",
      wallNeedToken: "壁の色を変えるには1トークンいるよ — まず答えてね！",
    } satisfies Record<HintKey, string>,
  },
} as const;

const STARTER: Placed[] = [
  { uid: 1, kind: "teddy", x: 400, y: 500 },
  { uid: 2, kind: "plant", x: 96, y: 470 },
  { uid: 3, kind: "cushion", x: 640, y: 500 },
];

/* How far each item's art reaches from its floor-contact origin (unscaled
   SVG units): l/r = sideways, t = above origin, b = below origin. Used to
   clamp positions so the WHOLE item always stays inside the room. */
const ART: Record<Kind, { l: number; r: number; t: number; b: number }> = {
  sajjadah: { l: 78, r: 78, t: 30, b: 2 },
  rehal: { l: 44, r: 44, t: 56, b: 2 },
  lamp: { l: 54, r: 54, t: 148, b: 7 },
  shelf: { l: 52, r: 52, t: 149, b: 2 },
  frame: { l: 56, r: 56, t: 114, b: 0 },
  plant: { l: 40, r: 40, t: 96, b: 2 },
  teddy: { l: 39, r: 39, t: 99, b: 2 },
  cushion: { l: 66, r: 66, t: 54, b: 8 },
  table: { l: 52, r: 52, t: 96, b: 2 },
  lights: { l: 90, r: 90, t: 78, b: 0 },
  snow: { l: 90, r: 90, t: 84, b: 0 },
  scarfcloud: { l: 62, r: 62, t: 62, b: 8 },
};

/* Gentle snow outside the window: [x, radius, fall seconds, delay seconds,
   static y offset for reduced-motion]. Pure SVG circles + one CSS
   animation — no images, negligible cost on a phone. */
const SNOWFLAKES: [number, number, number, number, number][] = [
  [104, 3.2, 7.5, -1.2, 30], [126, 2.4, 9, -5.4, 120], [148, 3.8, 8.2, -3.1, 70],
  [168, 2.2, 10, -7.8, 160], [188, 3.4, 7.8, -0.6, 45], [206, 2.6, 9.4, -6.2, 140],
  [224, 3.6, 8.6, -4.4, 90], [242, 2.3, 10.4, -2.5, 175], [260, 3.1, 7.2, -8.6, 55],
  [278, 2.7, 9.1, -1.9, 130], [292, 3.5, 8.4, -5.9, 80], [116, 2.5, 9.8, -8.1, 185],
  [158, 2.9, 8.9, -6.7, 105], [216, 2.4, 10.1, -3.8, 150], [252, 3.3, 7.6, -0.2, 25],
  [136, 3, 8.1, -4.9, 65], [196, 2.8, 9.6, -2.1, 115], [286, 2.2, 10.6, -7.2, 165],
];

const ROOM_W = 800, ROOM_H = 560;
/** Trash zone (SVG coords) — the labelled cloud bin, bottom-right. */
const TRASH = { x1: 636, y1: 424, x2: 800, y2: 560 };

function clampPos(kind: Kind, x: number, y: number): { x: number; y: number } {
  const s = ITEMS.find((d) => d.kind === kind)?.s ?? 1;
  const a = ART[kind];
  return {
    x: Math.max(a.l * s + 4, Math.min(ROOM_W - a.r * s - 4, x)),
    y: Math.max(a.t * s + 4, Math.min(ROOM_H - a.b * s - 4, y)),
  };
}

const SAVE_KEY = "belajarngaji:v2:room";
const ALBUM_KEY = "belajarngaji:v2:room-album";
const ALBUM_MAX = 3;
interface RoomSnapshot { id: number; wall: number; items: Placed[] }
let uidSeq = 100;

/** Hand-drawn furniture. Origin = floor contact point, art goes up (-y). */
function ItemArt({ kind }: { kind: Kind }) {
  switch (kind) {
    case "sajjadah":
      return (
        <g>
          <polygon points="-78,0 -52,-30 52,-30 78,0" fill="#2AA5A0" stroke="#1D7A76" strokeWidth="3" />
          <polygon points="-62,-4 -42,-24 42,-24 62,-4" fill="#7FD8CF" />
          <path d="M-20,-6 L-20,-16 Q0,-26 20,-16 L20,-6" fill="none" stroke="#FFF3C4" strokeWidth="3.5" />
          <circle cx="0" cy="-10" r="3.5" fill="#FFD66E" />
          <path d="M-52,-27 l-6,5 M52,-27 l6,5" stroke="#FFB7D5" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "rehal":
      return (
        <g>
          <path d="M-34,0 L18,-52 M34,0 L-18,-52" stroke="#9A6B3F" strokeWidth="9" strokeLinecap="round" />
          <path d="M-40,-46 Q-20,-58 0,-48 L0,-24 Q-20,-34 -40,-26 Z" fill="#FFFFFF" stroke="#5EB2F2" strokeWidth="3" />
          <path d="M40,-46 Q20,-58 0,-48 L0,-24 Q20,-34 40,-26 Z" fill="#F4FAFF" stroke="#5EB2F2" strokeWidth="3" />
          <path d="M-32,-40 q10,-5 24,-1 M-32,-33 q10,-5 24,-1 M8,-41 q10,-4 24,1 M8,-34 q10,-4 24,1" stroke="#7EC8F7" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <rect x="-44" y="-56" width="88" height="8" rx="4" fill="#C98F5A" />
        </g>
      );
    case "lamp":
      return (
        <g>
          <ellipse cx="0" cy="-96" rx="52" ry="52" fill="#FFD66E" opacity="0.22" />
          <rect x="-26" y="-6" width="52" height="7" rx="3.5" fill="#8A5A33" />
          <rect x="-4" y="-72" width="8" height="68" fill="#B07B45" />
          <path d="M30,-128 a30,30 0 1,0 18,52 a24,24 0 1,1 -18,-52 Z" fill="#FFD66E" stroke="#F5B81E" strokeWidth="3" transform="translate(-16 6)" />
          <path d="M26,-96 l3.4,7.4 7.4,3.4 -7.4,3.4 -3.4,7.4 -3.4,-7.4 -7.4,-3.4 7.4,-3.4 Z" fill="#FFB7D5" className="sparkle" />
        </g>
      );
    case "shelf":
      return (
        <g>
          <rect x="-52" y="-132" width="104" height="132" rx="8" fill="#C98F5A" stroke="#9A6B3F" strokeWidth="4" />
          <rect x="-44" y="-124" width="88" height="34" fill="#FFF7EA" />
          <rect x="-44" y="-84" width="88" height="34" fill="#FFF7EA" />
          <rect x="-44" y="-44" width="88" height="36" fill="#FFF7EA" />
          {[-38, -24, -8, 8, 24].map((x, i) => (
            <rect key={i} x={x} y={-120 + (i % 2) * 3} width="10" height="28" rx="2" fill={["#FF8FBF", "#5EB2F2", "#FFD66E", "#7ED491", "#B79CFF"][i]} />
          ))}
          {[-36, -18, 2, 20].map((x, i) => (
            <rect key={i} x={x} y="-80" width="11" height="28" rx="2" fill={["#7EC8F7", "#FFB7D5", "#FFC46E", "#5ED0C5"][i]} />
          ))}
          <circle cx="-24" cy="-58" r="11" fill="#FFD66E" />
          <path d="M-24,-66 v6 M-30,-60 h12" stroke="#F5B81E" strokeWidth="2.4" />
          <rect x="8" y="-40" width="26" height="30" rx="3" fill="#5EB2F2" />
          <path d="M14,-34 q7,-6 14,0 M14,-27 q7,-6 14,0" stroke="#fff" strokeWidth="2.2" fill="none" />
          <circle cx="0" cy="-140" r="9" fill="#7ED491" />
          <path d="M0,-132 v-8 M-6,-146 q6,-6 10,-1 M6,-146 q-6,-6 -10,-1" stroke="#3E9B4F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "frame":
      return (
        <g>
          <rect x="-46" y="-104" width="92" height="76" rx="10" fill="#FFE9A8" stroke="#B8860B" strokeWidth="7" />
          <rect x="-34" y="-92" width="68" height="52" rx="6" fill="#EFF9FF" />
          <text x="0" y="-52" textAnchor="middle" fontSize="34" fill="#2F7FC4" style={{ fontFamily: "var(--font-arabic), serif" }}>الله</text>
          <path d="M-46,-104 l10,-10 M46,-104 l-10,-10" stroke="#FFB7D5" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case "plant":
      return (
        <g>
          <path d="M0,-34 C-34,-44 -40,-78 -30,-96 C-12,-88 -4,-66 0,-48 C4,-66 12,-88 30,-96 C40,-78 34,-44 0,-34Z" fill="#5FBF73" />
          <path d="M0,-34 C-18,-52 -20,-74 -12,-88 M0,-34 C18,-52 20,-74 12,-88" stroke="#3E9B4F" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M-24,-2 L24,-2 L18,-38 L-18,-38 Z" fill="#E8875B" stroke="#C9663F" strokeWidth="3" />
          <rect x="-27" y="-44" width="54" height="9" rx="4" fill="#C9663F" />
          <circle cx="-8" cy="-20" r="3" fill="#FFD3B8" /><circle cx="10" cy="-14" r="3" fill="#FFD3B8" />
        </g>
      );
    case "teddy":
      return (
        <g>
          <circle cx="-26" cy="-86" r="13" fill="#B07B45" /><circle cx="26" cy="-86" r="13" fill="#B07B45" />
          <circle cx="-26" cy="-86" r="6.5" fill="#EBC79B" /><circle cx="26" cy="-86" r="6.5" fill="#EBC79B" />
          <ellipse cx="0" cy="-34" rx="30" ry="34" fill="#C98F5A" />
          <ellipse cx="0" cy="-28" rx="17" ry="21" fill="#F3DFC0" />
          <circle cx="0" cy="-72" r="27" fill="#C98F5A" />
          <ellipse cx="0" cy="-64" rx="12" ry="9" fill="#F3DFC0" />
          <circle cx="-10" cy="-78" r="3.4" fill="#3A2A1A" /><circle cx="10" cy="-78" r="3.4" fill="#3A2A1A" />
          <ellipse cx="0" cy="-68" rx="4.6" ry="3.4" fill="#3A2A1A" />
          <path d="M0,-64 q0,5 -6,6 M0,-64 q0,5 6,6" stroke="#3A2A1A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="-18" cy="-58" rx="6" ry="4" fill="#FFB7D5" /><ellipse cx="18" cy="-58" rx="6" ry="4" fill="#FFB7D5" />
          <path d="M-8,-46 L8,-46 L0,-34 Z" fill="#FF8FBF" />
          <circle cx="-30" cy="-12" r="9" fill="#B07B45" /><circle cx="30" cy="-12" r="9" fill="#B07B45" />
        </g>
      );
    case "cushion":
      return (
        <g>
          <path d="M-38,-8 a20,20 0 0,1 6,-38 a24,24 0 0,1 42,-8 a20,20 0 0,1 20,20 a18,18 0 0,1 -8,26 l-52,0 a18,18 0 0,1 -8,-16 Z" fill="#FFFFFF" stroke="#BFE6FF" strokeWidth="4" transform="translate(-14 8)" />
          <circle cx="-16" cy="-24" r="3.2" fill="#23405E" /><circle cx="14" cy="-24" r="3.2" fill="#23405E" />
          <path d="M-6,-14 q6,6 12,0" stroke="#23405E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="-26" cy="-16" rx="6" ry="4" fill="#FFB7D5" /><ellipse cx="24" cy="-16" rx="6" ry="4" fill="#FFB7D5" />
        </g>
      );
    case "table":
      return (
        <g>
          <rect x="-5" y="-46" width="10" height="46" fill="#9A6B3F" />
          <ellipse cx="0" cy="-48" rx="52" ry="12" fill="#EBC79B" stroke="#C98F5A" strokeWidth="3" />
          <path d="M-10,-58 h20 l-3,-20 h-14 Z" fill="#7EC8F7" />
          <circle cx="-8" cy="-84" r="7" fill="#FF8FBF" /><circle cx="6" cy="-88" r="8" fill="#FFB7D5" /><circle cx="16" cy="-80" r="6" fill="#FFD66E" />
          <path d="M-4,-78 q-8,-8 -14,-6 M6,-78 q2,-10 10,-12" stroke="#3E9B4F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "lights":
      return (
        <g>
          <path d="M-90,-78 Q0,-48 90,-78" fill="none" stroke="#8A6D4A" strokeWidth="3" />
          {[-68, -34, 0, 34, 68].map((x, i) => {
            const y = -66 - Math.abs(x) * 0.12 + (i % 2) * 4;
            const c = ["#FFD66E", "#FF8FBF", "#7EC8F7", "#7ED491", "#FFB7D5"][i];
            return (
              <g key={i}>
                <line x1={x} y1={y - 8} x2={x} y2={y} stroke="#8A6D4A" strokeWidth="2.4" />
                <circle cx={x} cy={y + 8} r="12" fill={c} opacity="0.3" />
                <path d={`M${x},${y} l3.4,7.4 7.4,3.4 -7.4,3.4 -3.4,7.4 -3.4,-7.4 -7.4,-3.4 7.4,-3.4 Z`} fill={c} className="sparkle" />
              </g>
            );
          })}
        </g>
      );
    case "snow":
      return (
        <g>
          <path d="M-90,-80 Q0,-50 90,-80" fill="none" stroke="#7FA8D9" strokeWidth="3" />
          {[-68, -34, 0, 34, 68].map((x, i) => {
            const y = -52 - Math.abs(x) * 0.14;
            const r = 13 - (i % 2) * 3;
            return (
              <g key={i} stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round">
                <line x1={x} y1={y - 16} x2={x} y2={y - r} stroke="#7FA8D9" strokeWidth="2.4" />
                {[0, 60, 120].map((a) => {
                  const rad = (a * Math.PI) / 180;
                  return <line key={a} x1={x - r * Math.cos(rad)} y1={y - r * Math.sin(rad)} x2={x + r * Math.cos(rad)} y2={y + r * Math.sin(rad)} />;
                })}
                <circle cx={x} cy={y} r="3" fill="#BFE6FF" stroke="none" />
              </g>
            );
          })}
          <path d="M-52,-84 l2.6,5.6 5.6,2.6 -5.6,2.6 -2.6,5.6 -2.6,-5.6 -5.6,-2.6 5.6,-2.6 Z" fill="#FFD66E" className="sparkle" />
          <path d="M52,-84 l2.6,5.6 5.6,2.6 -5.6,2.6 -2.6,5.6 -2.6,-5.6 -5.6,-2.6 5.6,-2.6 Z" fill="#FFD66E" className="sparkle" />
        </g>
      );
    case "scarfcloud":
      return (
        <g>
          <path d="M-44,-6 a22,22 0 0,1 4,-42 a26,26 0 0,1 46,-10 a22,22 0 0,1 24,22 a20,20 0 0,1 -10,30 l-56,0 a20,20 0 0,1 -8,-20 Z" fill="#FFFFFF" stroke="#BFE6FF" strokeWidth="4" transform="translate(-8 6)" />
          <circle cx="-18" cy="-30" r="3.4" fill="#23405E" /><circle cx="12" cy="-30" r="3.4" fill="#23405E" />
          <path d="M-8,-20 q5,5 10,0" stroke="#23405E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="-30" cy="-22" rx="6" ry="4" fill="#FFB7D5" /><ellipse cx="24" cy="-22" rx="6" ry="4" fill="#FFB7D5" />
          <path d="M-34,-12 Q-2,-2 30,-12 L30,-2 Q-2,8 -34,-2 Z" fill="#FF8FBF" />
          <path d="M18,-4 l4,26 l14,-2 l-6,-24 Z" fill="#FF8FBF" />
          <path d="M23,20 l1,7 M30,19 l2,7 M36,18 l3,6" stroke="#E7548F" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-2" cy="-8" r="3" fill="#FFE3F0" /><circle cx="-20" cy="-9" r="2.4" fill="#FFE3F0" />
        </g>
      );
  }
}

export function DecorateGame() {
  const { locale } = useLocale();
  const t = T[locale];
  const [items, setItems] = useState<Placed[]>(STARTER);
  const [wall, setWall] = useState(0);
  const [tokens, setTokens] = useState(0);
  const [earnOpen, setEarnOpen] = useState(false);
  const [armed, setArmed] = useState<Kind | null>(null);
  const [dragUid, setDragUid] = useState<number | null>(null);
  const [selectedUid, setSelectedUid] = useState<number | null>(null);
  const [poof, setPoof] = useState<{ x: number; y: number; k: number } | null>(null);
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState<HintKey | null>(null);
  const [album, setAlbum] = useState<RoomSnapshot[] | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ uid: number; dx: number; dy: number; downX: number; downY: number; moved: boolean } | null>(null);
  /* Guards so ONE tray tap can never produce TWO items: a room tap only
     places if the item was armed by an earlier, separate tap, and only
     once per arming. */
  const armedAt = useRef(0);
  const placeLock = useRef(0);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as { items: Placed[]; wall: number; tokens: number };
        if (Array.isArray(s.items)) setItems(s.items);
        if (typeof s.wall === "number") setWall(s.wall);
        if (typeof s.tokens === "number") setTokens(s.tokens);
      }
    } catch { /* ignore */ }
    try {
      const rawAlbum = window.localStorage.getItem(ALBUM_KEY);
      const parsed = rawAlbum ? (JSON.parse(rawAlbum) as RoomSnapshot[]) : [];
      setAlbum(Array.isArray(parsed) ? parsed.filter((sn) => sn && Array.isArray(sn.items)).slice(0, ALBUM_MAX) : []);
    } catch { setAlbum([]); }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (album === null) return;
    try { window.localStorage.setItem(ALBUM_KEY, JSON.stringify(album)); } catch { /* ignore */ }
  }, [album]);

  useEffect(() => {
    if (!loaded.current) return;
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify({ items, wall, tokens })); } catch { /* ignore */ }
  }, [items, wall, tokens]);

  const toSvg = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 800, y: ((e.clientY - r.top) / r.height) * 560 };
  };

  const tapTray = (kind: Kind) => {
    // Selecting ONLY arms the item — nothing is placed and no token is
    // spent until she taps the room (see onRoomDown).
    if (tokens < 1) { setEarnOpen(true); setHint("needToken"); return; }
    armedAt.current = Date.now();
    setArmed(kind);
    setSelectedUid(null);
    setHint("armed");
  };

  const onRoomDown = (e: React.PointerEvent) => {
    if (!armed) return;
    const now = Date.now();
    // Ignore the tail of the same tap that armed the item, and any repeat
    // fire right after a placement — one arming = one item = one token.
    if (now - armedAt.current < 200 || now - placeLock.current < 400) return;
    placeLock.current = now;
    const kind = armed;
    const pt = clampPos(kind, toSvg(e).x, toSvg(e).y);
    setItems((it) => [...it, { uid: ++uidSeq, kind, x: pt.x, y: pt.y }]);
    setTokens((t) => t - 1);
    setArmed(null);
    setHint("placed");
  };

  const onItemDown = (e: React.PointerEvent, it: Placed) => {
    e.stopPropagation();
    const pt = toSvg(e);
    dragRef.current = { uid: it.uid, dx: pt.x - it.x, dy: pt.y - it.y, downX: pt.x, downY: pt.y, moved: false };
    setDragUid(it.uid);
  };

  const onMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const pt = toSvg(e);
    if (Math.abs(pt.x - d.downX) + Math.abs(pt.y - d.downY) > 8) d.moved = true;
    setItems((arr) => arr.map((it) => {
      if (it.uid !== d.uid) return it;
      const p = clampPos(it.kind, pt.x - d.dx, pt.y - d.dy);
      return { ...it, x: p.x, y: p.y };
    }));
  };

  const deleteItem = (uid: number, at?: { x: number; y: number }) => {
    const it = items.find((i) => i.uid === uid);
    setItems((arr) => arr.filter((i) => i.uid !== uid));
    if (selectedUid === uid) setSelectedUid(null);
    if (it) {
      setPoof({ x: at?.x ?? it.x, y: (at?.y ?? it.y) - 40, k: Date.now() });
      window.setTimeout(() => setPoof(null), 550);
    }
    setHint("deleted");
  };

  const onUp = () => {
    const d = dragRef.current;
    if (d) {
      // Drop detection uses the ITEM's centre (its origin), not the raw
      // pointer, so it matches what she sees under her finger.
      const it = items.find((i) => i.uid === d.uid);
      if (it && d.moved && it.x >= TRASH.x1 && it.x <= TRASH.x2 && it.y >= TRASH.y1 && it.y <= TRASH.y2) {
        deleteItem(d.uid, { x: it.x, y: it.y });
      } else if (it && !d.moved) {
        // A simple tap on an item selects it (shows the Buang button).
        setSelectedUid(d.uid);
        setHint("selected");
      }
    }
    dragRef.current = null;
    setDragUid(null);
  };

  const applyWall = (i: number) => {
    if (i === wall) return;
    if (tokens < 1) { setEarnOpen(true); setHint("wallNeedToken"); return; }
    setWall(i); setTokens((t) => t - 1);
  };

  const finish = () => {
    fireConfetti({ particleCount: 180, spread: 110, origin: { y: 0.5 }, colors: ["#2FA8C9", "#3EC6A7", "#FFC94D", "#ffffff"] });
    setDone(true);
  };

  const saveSnapshot = () => {
    setAlbum((prev) => [{ id: Date.now(), wall, items: items.map((it) => ({ ...it })) }, ...(prev ?? [])].slice(0, ALBUM_MAX));
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2500);
  };

  const loadSnapshot = (sn: RoomSnapshot) => {
    const kinds = new Set(ITEMS.map((d) => d.kind));
    const restored = sn.items.filter((it) => kinds.has(it.kind)).map((it) => ({ ...it, uid: ++uidSeq }));
    setItems(restored);
    if (sn.wall >= 0 && sn.wall < WALLS.length) setWall(sn.wall);
    setSelectedUid(null);
    setArmed(null);
    setDone(false);
    window.scrollTo({ top: 0 });
  };

  const w = WALLS[wall];
  /* Snow falls outside the window in winter (Dec–Feb), and any time the
     "Snowy Night" wall is chosen so the reward is visible year-round. */
  const month = new Date().getMonth();
  const snowing = wall === WALLS.length - 1 || month === 11 || month <= 1;

  return (
    <div className="flex flex-col gap-4">
      <GameGuide gameId="dekorasi" title={{ id: "Dekorasi Kamar Ngaji", en: "Decorate My Prayer Room", ja: "お祈りの部屋かざり" }} steps={[{ icon: "⭐", text: { id: "Jawab soal untuk dapat token", en: "Answer a question to get a token", ja: "もんだいに答えてトークンをもらおう" } }, { icon: "🛋️", text: { id: "Pilih barang, lalu ketuk tempat di kamar", en: "Pick an item, then tap a spot in the room", ja: "アイテムをえらんで、部屋をタップして置こう" } }, { icon: "🖐️", text: { id: "Seret untuk memindah. Buang ke tempat sampah", en: "Drag to move it. Throw it in the trash to remove", ja: "ドラッグで移動。いらないものはゴミ箱へ" } }]} />
      <SurahGate gameId="dekorasi" />
      <section className="card-cloud flex items-center gap-3 p-4">
        <span className="floaty shrink-0"><CloudPuppy size={64} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-sky-700">{t.title}</h1>
          <p className="text-base font-semibold text-sky-900/70">{t.subtitle}</p>
        </div>
      </section>

      <TokenBar balance={tokens} unit={t.tokenUnit} earnLabel={t.earnLabel} onEarnClick={() => setEarnOpen(true)} />

      <div className="card-cloud overflow-hidden p-2">
        <svg
          ref={svgRef}
          viewBox="0 0 800 560"
          className="block h-auto w-full touch-none select-none"
          role="application"
          aria-label={t.roomAria}
          onPointerDown={onRoomDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
        >
          <defs>
            <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={w.a} /><stop offset="100%" stopColor={w.b} />
            </linearGradient>
            <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D9A05F" /><stop offset="100%" stopColor="#B97F3E" />
            </linearGradient>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={snowing ? "#5B7FB8" : "#7EC8F7"} /><stop offset="100%" stopColor={snowing ? "#DCEBFA" : "#EAF7FF"} />
            </linearGradient>
            <clipPath id="windowClip"><rect x="92" y="64" width="206" height="200" rx="12" /></clipPath>
          </defs>

          <rect x="0" y="0" width="800" height="386" fill="url(#wallGrad)" />
          <polygon points="800,0 800,386 736,386 736,0" fill="#00000010" />
          <circle cx="700" cy="52" r="4" fill="#fff" className="sparkle" />
          <circle cx="52" cy="40" r="3" fill="#fff" className="sparkle" />
          <polygon points="0,386 800,386 800,560 0,560" fill="url(#floorGrad)" />
          {[430, 478, 528].map((y) => (<line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#9A6B3F" strokeWidth="2" opacity="0.5" />))}
          {[140, 300, 500, 660].map((x) => (<line key={x} x1={x} y1="386" x2={x - 60} y2="560" stroke="#9A6B3F" strokeWidth="2" opacity="0.35" />))}
          <rect x="0" y="372" width="800" height="14" fill="#FFFFFF" opacity="0.9" />

          <g>
            <rect x="86" y="58" width="218" height="212" rx="16" fill="url(#skyGrad)" stroke="#FFFFFF" strokeWidth="12" />
            <g className="cloud-drift">
              <ellipse cx="150" cy="110" rx="34" ry="16" fill="#fff" /><ellipse cx="176" cy="102" rx="24" ry="14" fill="#fff" />
              <ellipse cx="248" cy="180" rx="28" ry="13" fill="#fff" opacity="0.9" />
            </g>
            {snowing ? (
              <path d="M274,80 a17,17 0 1,0 10,28 a13.5,13.5 0 1,1 -10,-28 Z" fill="#FFF3C4" />
            ) : (
              <circle cx="262" cy="94" r="17" fill="#FFD66E" stroke="#F5B81E" strokeWidth="3" />
            )}
            {snowing && (
              <g clipPath="url(#windowClip)" pointerEvents="none" aria-hidden="true">
                {SNOWFLAKES.map(([x, r, dur, delay, stillY], i) => (
                  <circle key={i} cx={x} cy="64" r={r} fill="#FFFFFF" className="snowflake-fall"
                    style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s`, ["--snow-y" as string]: `${stillY}px` } as React.CSSProperties} />
                ))}
                <ellipse cx="195" cy="268" rx="112" ry="12" fill="#FFFFFF" opacity="0.9" />
              </g>
            )}
            <line x1="195" y1="58" x2="195" y2="270" stroke="#fff" strokeWidth="8" />
            <line x1="86" y1="164" x2="304" y2="164" stroke="#fff" strokeWidth="8" />
            <path d="M78,48 q30,110 6,226 l44,0 q-16,-110 -6,-226 Z" fill="#7ED3E8" opacity="0.95" />
            <path d="M312,48 q-30,110 -6,226 l-44,0 q16,-110 6,-226 Z" fill="#7ED3E8" opacity="0.95" />
            <rect x="70" y="268" width="250" height="14" rx="7" fill="#fff" />
            <rect x="70" y="40" width="250" height="12" rx="6" fill="#E9B949" />
          </g>

          <g transform="translate(520 66)"><ItemArt kind="lights" /></g>

          {[...items].sort((a, b) => a.y - b.y).map((it) => {
            const s = ITEMS.find((d) => d.kind === it.kind)?.s ?? 1;
            return (
              <g
                key={it.uid}
                transform={`translate(${it.x} ${it.y}) scale(${s})`}
                                style={{ cursor: "grab", touchAction: "none", pointerEvents: armed ? "none" : "auto" }}
                onPointerDown={(e) => onItemDown(e, it)}
              >
                <g className={dragUid === it.uid ? undefined : "pop-place"}><ellipse cx="0" cy="2" rx="46" ry="8" fill="#00000018" />
                {selectedUid === it.uid && (
                  <ellipse cx="0" cy="-52" rx="72" ry="86" fill="none" stroke="#2FA8C9" strokeWidth="4" strokeDasharray="10 8" />
                )}
                <ItemArt kind={it.kind} />
                <rect x="-60" y="-150" width="120" height="155" fill="transparent" /></g>
              </g>
            );
          })}

          {/* Trash cloud — ALWAYS visible and clearly labelled. Drop a
              dragged item here (its centre inside the zone) to delete it,
              or tap an item and use the Buang button below the room. */}
          <g transform="translate(716 478)">
            <rect x={TRASH.x1 - 716} y={TRASH.y1 - 478} width={TRASH.x2 - TRASH.x1} height={TRASH.y2 - TRASH.y1} fill={dragUid !== null ? "#FFC94D" : "transparent"} opacity="0.10" rx="18" />
            <circle r="40" fill="#FFF7DB" stroke="#F5A623" strokeWidth="3" strokeDasharray="7 6" />
            <path d="M-15,-14 h30 M-10,-14 v18 a6,6 0 0,0 6,6 h8 a6,6 0 0,0 6,-6 v-18 M-5,-21 h10 v5 h-10 Z M-5,-6 v12 M5,-6 v12" fill="none" stroke="#B97A0A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <text y="62" textAnchor="middle" fontSize="19" fontWeight="800" fill="#B97A0A">🗑 {t.trash}</text>
          </g>
          {poof && (
            <g key={poof.k} transform={`translate(${poof.x} ${poof.y})`} className="pop-place" pointerEvents="none">
              <circle r="26" fill="#FFF7DB" opacity="0.85" />
              <circle cx="-24" cy="-10" r="10" fill="#FFF7DB" opacity="0.7" />
              <circle cx="24" cy="-8" r="12" fill="#FFF7DB" opacity="0.7" />
              <path d="M0,-24 l3.4,7.6 7.6,3.4 -7.6,3.4 -3.4,7.6 -3.4,-7.6 -7.6,-3.4 7.6,-3.4Z" fill="#FFD66E" />
            </g>
          )}
          {armed && (
            <text x="400" y="36" textAnchor="middle" fontSize="21" fontWeight="800" fill="#2F7FC4">
              {t.armedBanner(ITEMS.find((d) => d.kind === armed)?.name[locale] ?? "")}
            </text>
          )}
        </svg>
      </div>

      {snowing && <p className="text-center text-base font-bold text-sky-700">{t.snowCaption}</p>}

      {selectedUid !== null && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-base font-extrabold text-sky-800">
            {t.selectedLabel(ITEMS.find((d) => d.kind === items.find((i) => i.uid === selectedUid)?.kind)?.name[locale] ?? "")}
          </span>
          <button type="button" className="btn-candy min-h-12 px-6" style={{ background: "#2FA8C9" }}
            onClick={() => deleteItem(selectedUid)}>
            🗑 {t.trash}
          </button>
          <button type="button" className="btn-candy btn-candy-white min-h-12 px-5" onClick={() => setSelectedUid(null)}>
            {t.doneBtn}
          </button>
        </div>
      )}

      {hint && <p className="text-center text-base font-bold text-sky-700" aria-live="polite">{t.hints[hint]}</p>}

      <div className="card-cloud p-4">
        <p className="text-base font-extrabold text-sky-800">{t.wallTitle} <span className="font-bold text-teal-600">{t.tokenOne}</span></p>
        <div className="mt-2 flex flex-wrap gap-2">
          {WALLS.map((wd, i) => (
            <button key={wd.name.id} type="button" onClick={() => applyWall(i)}
              className={`min-h-12 flex-1 rounded-full border-[3px] px-3 text-base font-extrabold text-sky-950 shadow transition active:scale-95 ${i === wall ? "border-sky-400 ring-4 ring-sky-200" : "border-white"}`}
              style={{ background: `linear-gradient(135deg, ${wd.a}, ${wd.b})` }}>
              {wd.name[locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="card-cloud p-4">
        <p className="text-base font-extrabold text-sky-800">{t.itemsTitle} <span className="font-bold text-teal-600">{t.tokenPerItem}</span></p>
        <div className="tray-scroll no-scrollbar">
          {ITEMS.map((d) => (
            <button key={d.kind} type="button" onClick={() => tapTray(d.kind)}
              className={`flex w-24 flex-col items-center gap-1 rounded-3xl border-[3px] bg-sky-50 p-2 pt-1 shadow-sm transition active:scale-95 ${armed === d.kind ? "border-teal-400 ring-4 ring-teal-200" : "border-white"}`}>
              <svg viewBox="-95 -150 190 160" className="h-16 w-20" aria-hidden="true"><g transform="scale(0.82)"><ItemArt kind={d.kind} /></g></svg>
              <span className="text-center text-[13px] font-extrabold leading-tight text-sky-900">{d.name[locale]}</span>
            </button>
          ))}
        </div>
        <p className="text-sm font-semibold text-sky-900/60">{t.trayHint}</p>
      </div>

      <button type="button" onClick={finish} className="btn-candy w-full">{t.finishBtn}</button>

      {done && (
        <div className="card-cloud p-5 text-center">
          <p className="text-2xl font-extrabold text-sky-700">{t.doneTitle}</p>
          <p className="mt-1 text-base font-semibold text-sky-900/70">{t.doneText}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={saveSnapshot} className="btn-candy btn-candy-pink min-h-12 px-5">{t.saveBtn}</button>
            <button type="button" onClick={() => setDone(false)} className="btn-candy btn-candy-white min-h-12 px-5">{t.againBtn}</button>
          </div>
          {savedFlash && <p className="mt-2 text-base font-extrabold text-teal-600" aria-live="polite">{t.savedMsg}</p>}
        </div>
      )}

      <section className="card-cloud p-4" aria-label={t.albumTitle}>
        <p className="text-lg font-extrabold text-sky-800">{t.albumTitle}</p>
        {album && album.length > 0 ? (
          <>
            <p className="mt-1 text-sm font-semibold text-sky-900/60">{t.albumHint}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {album.map((sn, i) => {
                const sw = WALLS[sn.wall] ?? WALLS[0];
                return (
                  <div key={sn.id} className="relative">
                    <button type="button" onClick={() => loadSnapshot(sn)} aria-label={t.photoLabel(i + 1)}
                      className="block w-full overflow-hidden rounded-2xl ring-[3px] ring-white shadow transition active:scale-95">
                      <svg viewBox="0 0 800 560" className="block h-auto w-full" aria-hidden="true">
                        <rect x="0" y="0" width="800" height="386" fill={sw.b} />
                        <rect x="0" y="0" width="800" height="180" fill={sw.a} opacity="0.65" />
                        <polygon points="0,386 800,386 800,560 0,560" fill="#C98F5A" />
                        <rect x="86" y="58" width="218" height="212" rx="16" fill="#EAF7FF" stroke="#FFFFFF" strokeWidth="14" />
                        {[...sn.items].sort((a, b) => a.y - b.y).map((it) => {
                          const sc = ITEMS.find((d) => d.kind === it.kind)?.s ?? 1;
                          return (
                            <g key={it.uid} transform={`translate(${it.x} ${it.y}) scale(${sc})`}>
                              <ItemArt kind={it.kind} />
                            </g>
                          );
                        })}
                      </svg>
                    </button>
                    <button type="button" aria-label={t.deletePhoto}
                      onClick={() => setAlbum((prev) => (prev ?? []).filter((x) => x.id !== sn.id))}
                      className="absolute -right-1 -top-1 grid h-9 w-9 place-items-center rounded-full bg-teal-400 text-base font-extrabold text-white shadow ring-2 ring-white active:scale-90">
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <p className="mt-1 text-base font-semibold text-sky-900/60">{t.albumEmpty}</p>
        )}
      </section>

      <EarnSheet open={earnOpen} rewardLabel={t.rewardLabel} onEarn={() => setTokens((v) => v + 1)} onClose={() => setEarnOpen(false)} />
    </div>
  );
}
