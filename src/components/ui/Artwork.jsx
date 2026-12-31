const ARTWORK_PRESETS = {
  midnight: {
    base: 'bg-[radial-gradient(circle_at_72%_28%,#4c1d95_0%,#1e1b4b_38%,#0b0d17_78%)]',
    layerA:
      'bg-[radial-gradient(circle_at_24%_78%,rgba(96,165,250,0.42)_0%,transparent_52%)]',
    layerB:
      'bg-[linear-gradient(135deg,rgba(167,139,250,0.18)_0%,transparent_48%,rgba(15,23,42,0.75)_100%)]',
    motif: 'orbit',
    label: 'MM',
    code: '2.39:1',
  },
  'last-frame': {
    base: 'bg-[radial-gradient(circle_at_30%_32%,#78350f_0%,#291914_42%,#0e0d10_82%)]',
    layerA:
      'bg-[linear-gradient(180deg,transparent_46%,rgba(245,158,11,0.22)_54%,transparent_64%)]',
    layerB:
      'bg-[radial-gradient(circle_at_78%_75%,rgba(217,119,6,0.22)_0%,transparent_50%)]',
    motif: 'aperture',
    label: 'LF',
    code: '35MM',
  },
  'silent-streets': {
    base: 'bg-[linear-gradient(160deg,#1e293b_0%,#0f172a_48%,#090c14_100%)]',
    layerA:
      'bg-[radial-gradient(circle_at_50%_18%,rgba(148,163,184,0.34)_0%,transparent_54%)]',
    layerB:
      'bg-[linear-gradient(0deg,rgba(56,189,248,0.18)_0%,transparent_44%)]',
    motif: 'horizon',
    label: 'SS',
    code: '16MM',
  },
  'after-rain': {
    base: 'bg-[radial-gradient(circle_at_68%_22%,#334155_0%,#172033_45%,#0b0f19_88%)]',
    layerA:
      'bg-[radial-gradient(circle_at_28%_82%,rgba(245,158,11,0.24)_0%,transparent_48%)]',
    layerB:
      'bg-[linear-gradient(115deg,rgba(96,165,250,0.22)_0%,transparent_45%,rgba(167,139,250,0.18)_100%)]',
    motif: 'rain',
    label: 'AR',
    code: 'STEREO',
  },
  'forgotten-road': {
    base: 'bg-[linear-gradient(175deg,#1e1b4b_0%,#312e81_26%,#1c1917_68%,#0c0a09_100%)]',
    layerA:
      'bg-[radial-gradient(circle_at_50%_62%,rgba(251,146,60,0.28)_0%,transparent_48%)]',
    layerB:
      'bg-[linear-gradient(0deg,rgba(0,0,0,0.58)_0%,transparent_45%)]',
    motif: 'road',
    label: 'FR',
    code: '2.39:1',
  },
  horizon: {
    base: 'bg-[linear-gradient(180deg,#0f172a_0%,#1e293b_52%,#111827_100%)]',
    layerA:
      'bg-[radial-gradient(circle_at_50%_52%,rgba(96,165,250,0.26)_0%,transparent_46%)]',
    layerB:
      'bg-[linear-gradient(180deg,transparent_50%,rgba(255,255,255,0.06)_51%,transparent_54%)]',
    motif: 'horizon',
    label: 'BH',
    code: 'DOC',
  },
  echoes: {
    base: 'bg-[radial-gradient(circle_at_35%_35%,#065f46_0%,#0f292a_40%,#0b1015_85%)]',
    layerA:
      'bg-[radial-gradient(circle_at_75%_72%,rgba(96,165,250,0.22)_0%,transparent_52%)]',
    layerB:
      'bg-[linear-gradient(135deg,rgba(52,211,153,0.16)_0%,transparent_58%)]',
    motif: 'vinyl',
    label: 'EL',
    code: 'LP · 01',
  },
  'neon-dreams': {
    base: 'bg-[radial-gradient(circle_at_28%_28%,#3b0764_0%,#1e1b4b_42%,#090a12_88%)]',
    layerA:
      'bg-[radial-gradient(circle_at_78%_68%,rgba(52,211,153,0.26)_0%,transparent_50%)]',
    layerB:
      'bg-[linear-gradient(145deg,rgba(192,132,252,0.26)_0%,transparent_42%,rgba(56,189,248,0.2)_100%)]',
    motif: 'orbit',
    label: 'ND',
    code: '4K HDR',
  },
}

function ArtworkMotif({ motif, featured }) {
  if (motif === 'orbit' || motif === 'vinyl') {
    return (
      <>
        <div
          aria-hidden="true"
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 ${
            featured ? 'h-48 w-48 sm:h-60 sm:w-60' : 'h-[78%] w-[78%]'
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12 ${
            featured ? 'h-32 w-32 sm:h-40 sm:w-40' : 'h-[52%] w-[52%]'
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 ring-1 ring-white/25 ${
            featured ? 'h-12 w-12' : 'h-[18%] w-[18%]'
          }`}
        />
      </>
    )
  }

  if (motif === 'aperture') {
    return (
      <>
        <div
          aria-hidden="true"
          className="absolute inset-[18%] rounded-sm border border-amber-300/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-[12%] top-1/2 h-px bg-amber-300/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-[18%] left-1/2 w-px bg-amber-300/15"
        />
      </>
    )
  }

  if (motif === 'horizon') {
    return (
      <>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[56%] h-px bg-white/25"
        />
        <div
          aria-hidden="true"
          className="absolute top-[56%] left-1/2 h-1/2 w-full -translate-x-1/2 bg-gradient-to-b from-white/8 to-transparent"
        />
        <div
          aria-hidden="true"
          className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-white/20 blur-[1px] ${
            featured ? 'top-[32%] h-14 w-14' : 'top-[34%] h-[22%] w-[22%]'
          }`}
        />
      </>
    )
  }

  if (motif === 'rain') {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-linear-gradient(110deg,transparent_0px,transparent_12px,rgba(255,255,255,0.06)_12px,rgba(255,255,255,0.06)_13px)]"
      />
    )
  }

  // road
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[52%] h-px bg-white/20"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-[48%] w-[38%] -translate-x-1/2 bg-white/6 [clip-path:polygon(44%_0%,56%_0%,100%_100%,0%_100%)]"
      />
    </>
  )
}

export function Artwork({
  variant = 'midnight',
  title = '',
  size = 'md',
  className = '',
}) {
  const preset = ARTWORK_PRESETS[variant] ?? ARTWORK_PRESETS.midnight
  const isFeatured = size === 'featured'
  const isCard = size === 'card'

  const sizeClasses = {
    sm: 'h-12 w-12 rounded-xl',
    md: 'h-14 w-14 rounded-xl',
    card: 'aspect-[16/10] w-full rounded-2xl',
    featured: 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px] w-full rounded-2xl',
  }

  return (
    <div
      role="img"
      aria-label={title ? `${title} cover artwork` : 'Release artwork'}
      className={`relative overflow-hidden border border-white/10 ${preset.base} ${sizeClasses[size] ?? sizeClasses.md} ${className}`}
    >
      <div aria-hidden="true" className={`absolute inset-0 ${preset.layerA}`} />
      <div aria-hidden="true" className={`absolute inset-0 ${preset.layerB}`} />
      <ArtworkMotif motif={preset.motif} featured={isFeatured} />
      <div aria-hidden="true" className="artwork-grain pointer-events-none absolute inset-0" />

      {isFeatured ? (
        <>
          <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-white/65 uppercase">
            <span>The Moon Devs</span>
            <span>{preset.code}</span>
          </div>
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between">
            <span className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">
              Studio Master
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight text-white/20">
              {preset.label}
            </span>
          </div>
          {/* Subtle frame corner marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-white/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-2.5 w-2.5 border-t border-r border-white/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-white/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-2.5 w-2.5 border-r border-b border-white/30"
          />
        </>
      ) : isCard ? (
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.18em] text-white/70 uppercase">
            {preset.code}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-white/40">
            {preset.label}
          </span>
        </div>
      ) : (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-display text-xs font-semibold tracking-[0.12em] text-white/75">
            {preset.label}
          </span>
        </div>
      )}
    </div>
  )
}
