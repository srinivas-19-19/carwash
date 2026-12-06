import { useMemo } from 'react';

export default function QrCheckInPass({ code = 'VAS-7314', size = 84 }) {
  // Deterministic 9x9 matrix with finder corners for clean vector bay pass
  const cells = useMemo(() => {
    const seed = code.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 3), 17);
    const grid = [];
    for (let r = 0; r < 9; r += 1) {
      for (let c = 0; c < 9; c += 1) {
        const inTopLeft = r < 3 && c < 3;
        const inTopRight = r < 3 && c > 5;
        const inBottomLeft = r > 5 && c < 3;

        if (inTopLeft || inTopRight || inBottomLeft) {
          const lr = r > 5 ? r - 6 : r;
          const lc = c > 5 ? c - 6 : c;
          const isBorder = lr === 0 || lr === 2 || lc === 0 || lc === 2;
          const isCenter = lr === 1 && lc === 1;
          if (isBorder || isCenter) grid.push(`${r}-${c}`);
        } else if ((seed + r * 7 + c * 11 + r * c) % 3 !== 0) {
          grid.push(`${r}-${c}`);
        }
      }
    }
    return grid;
  }, [code]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 90 90"
      className="rounded-xl border border-slate-200 bg-white p-1.5"
      aria-label={`Bay check-in QR pass for ${code}`}
    >
      {cells.map((key) => {
        const [r, c] = key.split('-').map(Number);
        return (
          <rect
            key={key}
            x={c * 10 + 1}
            y={r * 10 + 1}
            width={8}
            height={8}
            rx={1.8}
            fill="#0F172A"
          />
        );
      })}
    </svg>
  );
}
