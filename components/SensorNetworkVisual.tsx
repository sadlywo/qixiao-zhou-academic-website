import { Activity, RadioTower, Waves } from "lucide-react";

export function SensorNetworkVisual({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div
        className="relative mx-auto aspect-square w-44 overflow-hidden rounded-sm border border-slate-200 bg-slate-50"
        aria-label="Abstract ocean sensor network visualization"
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 220 220" role="presentation">
          <path d="M24 155 C60 126, 88 174, 126 145 S177 124, 202 158" fill="none" stroke="#94a3b8" strokeWidth="3" />
          <path d="M25 176 C60 150, 94 190, 130 166 S178 148, 203 180" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M38 62 C58 34, 79 84, 101 56 S142 46, 165 70 S185 82, 199 56" fill="none" stroke="#64748b" strokeWidth="2.5" />
          <path d="M48 116 L82 78 L127 107 L170 72" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="6 6" />
          {[
            [48, 116],
            [82, 78],
            [127, 107],
            [170, 72],
            [145, 145]
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="11" fill="#e5e7eb" />
              <circle cx={cx} cy={cy} r="5" fill="#475569" />
            </g>
          ))}
          <path d="M145 145 L170 72" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="6 6" />
        </svg>
        <div className="absolute bottom-3 left-3 right-3 rounded-sm border border-slate-200 bg-white/90 px-3 py-2 text-xs text-slate-600">
          IMU/MEMS · in-situ sensing
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden rounded-sm border border-slate-200 bg-white p-5"
      aria-label="Abstract ocean sensor network visualization"
    >
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-600">Marine Monitoring</p>
          <p className="mt-1 text-sm text-muted">Sensor nodes · Time-series signals</p>
        </div>
        <RadioTower aria-hidden="true" className="text-slate-500" size={24} />
      </div>

      <div className="relative mt-6 h-64 rounded-sm border border-slate-200 bg-slate-50">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 270" role="presentation">
          <path d="M22 194 C90 154, 135 226, 205 185 S326 148, 398 196" fill="none" stroke="#94a3b8" strokeWidth="3" />
          <path d="M24 218 C88 178, 142 238, 212 205 S326 174, 398 222" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M58 72 C84 40, 122 98, 156 64 S220 50, 252 78 S322 114, 360 68" fill="none" stroke="#64748b" strokeWidth="3" />
          <path d="M70 132 L145 88 L228 122 L320 72" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="7 7" />
          {[
            [70, 132],
            [145, 88],
            [228, 122],
            [320, 72],
            [270, 178]
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
                <circle cx={cx} cy={cy} r="15" fill="#e5e7eb" />
                <circle cx={cx} cy={cy} r="6" fill="#475569" />
            </g>
          ))}
          <path d="M270 178 L320 72" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="7 7" />
        </svg>
        <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-3">
          {[
            ["IMU", "stable"],
            ["MEMS", "network"],
            ["Ocean", "in-situ"]
          ].map(([label, value]) => (
            <div key={label} className="rounded-sm border border-slate-200 bg-white/90 p-3">
              <p className="text-xs font-semibold text-slate-700">{label}</p>
              <p className="mt-1 text-xs text-muted">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 rounded-sm border border-line px-3 py-2 text-muted">
          <Activity aria-hidden="true" size={16} className="text-slate-500" />
          Signal modeling
        </div>
        <div className="flex items-center gap-2 rounded-sm border border-line px-3 py-2 text-muted">
          <Waves aria-hidden="true" size={16} className="text-slate-500" />
          Field monitoring
        </div>
      </div>
    </div>
  );
}
