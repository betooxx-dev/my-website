const line = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 2,
} as const;

/** An agent between two checks: what comes in and what goes out. */
function GuardedAgent() {
  return (
    <>
      <path {...line} d="M30 90h58M112 90h42M206 90h42M272 90h58" />
      <path {...line} d="M100 52v76M260 52v76" strokeWidth={6} />
      <rect
        x="154"
        y="64"
        width="52"
        height="52"
        rx="14"
        className="fill-primary"
      />
      <circle cx="171" cy="88" r="4" className="fill-background" />
      <circle cx="189" cy="88" r="4" className="fill-background" />
      <circle cx="30" cy="90" r="7" fill="currentColor" />
      <circle cx="330" cy="90" r="7" fill="currentColor" />
    </>
  );
}

/** Scattered sources that meet in one traceable process. */
function ConnectedProcess() {
  return (
    <>
      <path
        {...line}
        d="M88 40c50 0 40 50 82 50M88 90h82M88 140c50 0 40-50 82-50"
      />
      <path {...line} d="M194 90h50M268 90h40" />
      <rect {...line} x="44" y="26" width="44" height="28" rx="6" />
      <path {...line} d="m48 32 18 12 18-12" />
      <rect {...line} x="50" y="74" width="32" height="34" rx="5" />
      <path {...line} d="M58 86h16M58 96h10" />
      <ellipse {...line} cx="66" cy="130" rx="20" ry="7" />
      <path {...line} d="M46 130v20c0 9 40 9 40 0v-20" />
      <circle cx="182" cy="90" r="12" className="fill-primary" />
      <circle {...line} cx="256" cy="90" r="12" />
      <path {...line} d="m308 90 8 8 16-18" />
    </>
  );
}

/** Loose data that becomes ordered records. */
function OrderedData() {
  return (
    <>
      <circle cx="46" cy="44" r="6" fill="currentColor" />
      <circle cx="84" cy="78" r="6" fill="currentColor" />
      <circle cx="40" cy="104" r="6" fill="currentColor" />
      <circle cx="92" cy="134" r="6" fill="currentColor" />
      <circle cx="104" cy="42" r="6" fill="currentColor" />
      <path {...line} d="M130 90h40m-10-10 10 10-10 10" />
      <rect {...line} x="198" y="32" width="126" height="116" rx="12" />
      <path {...line} d="M198 62h126M238 78h68M238 104h52M238 130h62" />
      <circle cx="219" cy="78" r="6" className="fill-primary" />
      <circle cx="219" cy="104" r="6" className="fill-primary" />
      <circle cx="219" cy="130" r="6" className="fill-primary" />
    </>
  );
}

/** Functions in one module: three belong together, one does not. */
function ModuleCohesion() {
  return (
    <>
      <rect
        {...line}
        x="62"
        y="22"
        width="236"
        height="136"
        rx="16"
        strokeDasharray="5 8"
      />
      <path {...line} d="m112 110 38-54 40 54Z" />
      <circle cx="150" cy="56" r="13" className="fill-primary" />
      <circle cx="112" cy="110" r="13" className="fill-primary" />
      <circle cx="190" cy="110" r="13" className="fill-primary" />
      <circle {...line} cx="254" cy="78" r="13" />
    </>
  );
}

const drawings = {
  aeromexico: GuardedAgent,
  handbook: ConnectedProcess,
  agora: OrderedData,
  upc: ModuleCohesion,
};

export type CaseArtName = keyof typeof drawings;

export default function CaseArt({ name }: { name: CaseArtName }) {
  const Drawing = drawings[name];
  return (
    <div className="flex aspect-[2/1] items-center justify-center overflow-hidden rounded-2xl bg-primary/8 text-foreground">
      <svg aria-hidden="true" viewBox="0 0 360 180" className="size-full">
        <Drawing />
      </svg>
    </div>
  );
}
