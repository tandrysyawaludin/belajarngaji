"use client";

import { useEffect, useRef, useState } from "react";

export interface WheelSegment {
  label: string;
  color: string;
  icon?: string;
}

/**
 * Roda putar (spin the wheel) bersama untuk game Balap Kuda & Memanah.
 * Ketuk tombol -> roda berputar ~3,2 detik dengan easing keluar,
 * lalu onResult(index) dipanggil dengan segmen yang berhenti di penunjuk atas.
 */
export function SpinWheel({
  segments,
  buttonLabel,
  spinningLabel,
  disabled = false,
  onResult,
}: {
  segments: WheelSegment[];
  buttonLabel: string;
  spinningLabel: string;
  disabled?: boolean;
  onResult: (index: number) => void;
}) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const n = segments.length;
  const segAngle = 360 / n;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const spin = () => {
    if (spinning || disabled) return;
    const result = Math.floor(Math.random() * n);
    // Segmen `result` harus berhenti di penunjuk (atas, -90deg).
    // Pusat segmen i pada sudut i*segAngle + segAngle/2 (dari atas, searah jarum jam).
    const targetMod = (360 - (result * segAngle + segAngle / 2) + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = ((targetMod - currentMod) + 360) % 360;
    const next = rotation + 360 * 5 + delta;
    setRotation(next);
    setSpinning(true);
    timer.current = setTimeout(() => {
      setSpinning(false);
      onResult(result);
    }, 3300);
  };

  const R = 100;
  const polar = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: 110 + r * Math.cos(rad), y: 110 + r * Math.sin(rad) };
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: 220, height: 220 }}>
        {/* penunjuk */}
        <div
          className="absolute left-1/2 top-[-6px] z-10 -translate-x-1/2 text-3xl drop-shadow"
          aria-hidden="true"
        >
          🔻
        </div>
        <svg
          viewBox="0 0 220 220"
          className="h-full w-full drop-shadow-xl"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 3.2s cubic-bezier(0.12, 0.8, 0.08, 1)"
              : "none",
          }}
          aria-hidden="true"
        >
          <circle cx="110" cy="110" r="106" fill="#ffffff" />
          {segments.map((seg, i) => {
            const a0 = i * segAngle;
            const a1 = a0 + segAngle;
            const p0 = polar(a0, R);
            const p1 = polar(a1, R);
            const mid = polar(a0 + segAngle / 2, R * 0.68);
            const large = segAngle > 180 ? 1 : 0;
            return (
              <g key={i}>
                <path
                  d={`M110,110 L${p0.x},${p0.y} A${R},${R} 0 ${large} 1 ${p1.x},${p1.y} Z`}
                  fill={seg.color}
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <text
                  x={mid.x}
                  y={mid.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={seg.icon ? 17 : 15}
                  fontWeight="800"
                  fill="#ffffff"
                  stroke="rgba(0,0,0,0.25)"
                  strokeWidth="0.6"
                  transform={`rotate(${a0 + segAngle / 2} ${mid.x} ${mid.y})`}
                >
                  {seg.icon ? `${seg.icon} ${seg.label}` : seg.label}
                </text>
              </g>
            );
          })}
          <circle cx="110" cy="110" r="20" fill="#ffffff" stroke="#E9B949" strokeWidth="4" />
          <text x="110" y="111" textAnchor="middle" dominantBaseline="middle" fontSize="17">
            ⭐
          </text>
        </svg>
      </div>
      <button
        type="button"
        onClick={spin}
        disabled={spinning || disabled}
        className="btn-candy btn-candy-pink min-h-14 touch-manipulation select-none px-8 text-lg disabled:opacity-50"
      >
        {spinning ? spinningLabel : buttonLabel}
      </button>
    </div>
  );
}
