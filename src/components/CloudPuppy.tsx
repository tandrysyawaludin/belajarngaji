"use client";

import { useLocale } from "@/components/LocaleProvider";

const T = {
  id: { label: "Awan, anak anjing awan yang ceria" },
  en: { label: "Awan, a cheerful cloud puppy" },
  ja: { label: "アワン、元気な雲の子犬" },
} as const;

interface CloudPuppyProps {
  size?: number;
  className?: string;
  /** Winter scarf color, or null/undefined for no scarf. */
  scarfColor?: string | null;
}

/**
 * Awan — an original fluffy white cloud-puppy mascot.
 * Smooth inline SVG only: long droopy ears, a teal explorer cap
 * with a sunny star, soft cheeks and a tiny swirl tail — a mascot
 * for every kid, boy or girl. No third-party characters.
 */
export function CloudPuppy({ size = 120, className = "", scarfColor = null }: CloudPuppyProps) {
  const { locale } = useLocale();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label={T[locale].label}
      className={className}
    >
      {/* tail swirl */}
      <path d="M168 148c14-2 20-12 14-22-5-8-16-7-18 1-1 6 4 9 8 7" fill="none" stroke="#EAF6FF" strokeWidth="10" strokeLinecap="round" />
      <path d="M168 148c14-2 20-12 14-22-5-8-16-7-18 1-1 6 4 9 8 7" fill="none" stroke="#BFE6FF" strokeWidth="3" strokeLinecap="round" />
      {/* long droopy ears */}
      <ellipse cx="38" cy="104" rx="22" ry="48" fill="#FFFFFF" stroke="#D6F0FF" strokeWidth="4" transform="rotate(14 38 104)" />
      <ellipse cx="162" cy="104" rx="22" ry="48" fill="#FFFFFF" stroke="#D6F0FF" strokeWidth="4" transform="rotate(-14 162 104)" />
      <ellipse cx="40" cy="112" rx="10" ry="30" fill="#D9F2F7" transform="rotate(14 40 112)" />
      <ellipse cx="160" cy="112" rx="10" ry="30" fill="#D9F2F7" transform="rotate(-14 160 112)" />
      {/* fluffy cloud body / head */}
      <g fill="#FFFFFF" stroke="#D6F0FF" strokeWidth="4">
        <circle cx="100" cy="108" r="58" />
        <circle cx="58" cy="76" r="28" stroke="none" />
        <circle cx="100" cy="58" r="32" stroke="none" />
        <circle cx="142" cy="76" r="28" stroke="none" />
        <circle cx="66" cy="146" r="24" stroke="none" />
        <circle cx="134" cy="146" r="24" stroke="none" />
      </g>
      {/* little feet */}
      <ellipse cx="72" cy="168" rx="16" ry="9" fill="#FFFFFF" stroke="#D6F0FF" strokeWidth="3" />
      <ellipse cx="128" cy="168" rx="16" ry="9" fill="#FFFFFF" stroke="#D6F0FF" strokeWidth="3" />
      {/* teal explorer cap with a sunny star */}
      <g>
        <path d="M64 52 Q100 14 136 52 L136 58 Q100 44 64 58 Z" fill="#2FA8C9" stroke="#17708C" strokeWidth="3" strokeLinejoin="round" />
        <path d="M58 58 Q100 42 142 58 Q100 68 58 58 Z" fill="#17708C" />
        <path d="M100 28 l3.2 6.6 7.3 1 -5.3 5.1 1.3 7.2 -6.5 -3.4 -6.5 3.4 1.3 -7.2 -5.3 -5.1 7.3 -1 Z" fill="#FFC94D" stroke="#F5A623" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      {/* soft cheeks */}
      <ellipse cx="62" cy="122" rx="11" ry="7" fill="#FFC9A3" opacity="0.85" />
      <ellipse cx="138" cy="122" rx="11" ry="7" fill="#FFC9A3" opacity="0.85" />
      {/* happy face */}
      <path d="M76 104 q7 -8 14 0" fill="none" stroke="#23405E" strokeWidth="4" strokeLinecap="round" />
      <path d="M110 104 q7 -8 14 0" fill="none" stroke="#23405E" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="100" cy="116" rx="6" ry="4.5" fill="#23405E" />
      <path d="M92 126 q8 7 16 0" fill="none" stroke="#23405E" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M100 130 q0 6 -6 6 M100 130 q0 6 6 6" fill="none" stroke="#F5A623" strokeWidth="3" strokeLinecap="round" />
      {/* cozy winter scarf (optional dress-up) */}
      {scarfColor && (
        <g>
          {/* hanging tail */}
          <g transform="rotate(8 138 152)">
            <rect x="126" y="148" width="24" height="38" rx="7" fill={scarfColor} />
            <path d="M126 160h24M126 172h24" stroke="#FFFFFF" strokeWidth="5" opacity="0.75" />
            <path d="M131 186v7M138 186v7M145 186v7" stroke={scarfColor} strokeWidth="3.5" strokeLinecap="round" />
          </g>
          {/* wrap around the neck */}
          <path d="M50 136 Q100 158 150 136 L150 152 Q100 174 50 152 Z" fill={scarfColor} />
          <path d="M62 141 Q100 159 138 141" fill="none" stroke="#FFFFFF" strokeWidth="5" opacity="0.75" strokeLinecap="round" />
          {/* tiny snowflake on the wrap */}
          <g stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.95">
            <path d="M82 146v10M77.5 148.5l9 5M86.5 148.5l-9 5" />
          </g>
        </g>
      )}
      {/* sparkles */}
      <path d="M28 42 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="#FFD66E" />
      <path d="M172 36 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4 Z" fill="#7ED3E8" />
    </svg>
  );
}
