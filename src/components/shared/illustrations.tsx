// Original flat illustrations for the fictional shops. Drawn for this demo, no third-party art.

import type { ReactElement } from "react";

export type ArtName = "cake" | "garden" | "petite";

const ink = {
  icing: "#fff4df",
  icingShade: "#f3e2c4",
  pecan: "#8a5a3b",
  stand: "#e9ddc9",
  standShade: "#d6c7ae",
  kraft: "#d9b98c",
  kraftShade: "#c19f72",
  twine: "#8f744d",
  peach: "#ffc7a8",
  apricot: "#f2a47b",
  plum: "#6b3a66",
  cream: "#fffaf0",
  gold: "#e0a94f",
  leaf: "#185442",
  leafLight: "#3f7d63",
} as const;

function Bloom({
  x,
  y,
  r,
  petal,
  heart,
}: {
  x: number;
  y: number;
  r: number;
  petal: string;
  heart: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx={0}
          cy={-r * 0.56}
          rx={r * 0.48}
          ry={r * 0.6}
          fill={petal}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r={r * 0.36} fill={heart} />
    </g>
  );
}

function Leaf({ x, y, length, angle, light }: { x: number; y: number; length: number; angle: number; light?: boolean }) {
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={length * 0.28}
      ry={length * 0.5}
      fill={light ? ink.leafLight : ink.leaf}
      transform={`rotate(${angle} ${x} ${y})`}
    />
  );
}

function Wrap({ top, half, tip }: { top: number; half: number; tip: number }) {
  return (
    <g>
      <path d={`M ${200 - half} ${top} L ${200 + half} ${top} L 214 ${tip} L 186 ${tip} Z`} fill={ink.kraft} />
      <path d={`M 200 ${top} L ${200 + half} ${top} L 214 ${tip} L 200 ${tip} Z`} fill={ink.kraftShade} />
      <rect x={180} y={tip - 46} width={40} height={9} rx={4.5} fill={ink.twine} />
    </g>
  );
}

function Cake() {
  const pecans = [-84, -56, -28, 0, 28, 56, 84];
  return (
    <g>
      <ellipse cx={200} cy={338} rx={96} ry={12} fill={ink.standShade} />
      <rect x={190} y={300} width={20} height={36} fill={ink.stand} />
      <ellipse cx={200} cy={300} rx={150} ry={20} fill={ink.stand} />
      <ellipse cx={200} cy={294} rx={150} ry={20} fill={ink.cream} />

      <path d="M 88 176 L 88 286 A 112 20 0 0 0 312 286 L 312 176 Z" fill={ink.icing} />
      <path d="M 232 176 L 232 304 A 112 20 0 0 0 312 286 L 312 176 Z" fill={ink.icingShade} opacity={0.7} />
      <path
        d="M 88 250 Q 104 266 120 250 T 152 250 T 184 250 T 216 250 T 248 250 T 280 250 T 312 250"
        fill="none"
        stroke={ink.apricot}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <ellipse cx={200} cy={176} rx={112} ry={24} fill={ink.cream} />

      {pecans.map((dx) => (
        <ellipse
          key={dx}
          cx={200 + dx}
          cy={176 + Math.round(Math.sqrt(1 - (dx / 112) ** 2) * 15)}
          rx={11}
          ry={6}
          fill={ink.pecan}
        />
      ))}

      {[-34, 0, 34].map((dx) => (
        <g key={dx}>
          <rect x={197 + dx} y={104} width={6} height={64} rx={3} fill={ink.peach} />
          <path
            d={`M ${200 + dx} 80 Q ${208 + dx} 94 ${200 + dx} 102 Q ${192 + dx} 94 ${200 + dx} 80 Z`}
            fill={ink.gold}
          />
        </g>
      ))}
    </g>
  );
}

function Garden() {
  return (
    <g>
      <Leaf x={92} y={150} length={84} angle={-52} />
      <Leaf x={308} y={150} length={84} angle={52} />
      <Leaf x={128} y={96} length={72} angle={-26} light />
      <Leaf x={272} y={96} length={72} angle={26} light />
      <Leaf x={200} y={70} length={70} angle={0} />
      <Leaf x={70} y={206} length={64} angle={-74} light />
      <Leaf x={330} y={206} length={64} angle={74} light />
      <Wrap top={214} half={112} tip={366} />
      <Bloom x={118} y={186} r={36} petal={ink.peach} heart={ink.apricot} />
      <Bloom x={282} y={186} r={36} petal={ink.apricot} heart={ink.gold} />
      <Bloom x={200} y={196} r={42} petal={ink.cream} heart={ink.gold} />
      <Bloom x={152} y={124} r={38} petal={ink.apricot} heart={ink.peach} />
      <Bloom x={250} y={124} r={38} petal={ink.peach} heart={ink.apricot} />
      <Bloom x={200} y={102} r={26} petal={ink.plum} heart={ink.peach} />
      <Bloom x={92} y={128} r={22} petal={ink.plum} heart={ink.peach} />
      <Bloom x={310} y={128} r={22} petal={ink.cream} heart={ink.gold} />
      <Bloom x={238} y={178} r={20} petal={ink.plum} heart={ink.peach} />
    </g>
  );
}

function Petite() {
  return (
    <g>
      <Leaf x={166} y={150} length={58} angle={-30} />
      <Leaf x={236} y={146} length={52} angle={30} light />
      {[
        [150, 196],
        [160, 180],
        [246, 190],
        [252, 172],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={6} fill={ink.cream} stroke={ink.icingShade} strokeWidth={2} />
      ))}
      <Wrap top={226} half={62} tip={340} />
      <Bloom x={180} y={206} r={26} petal={ink.peach} heart={ink.apricot} />
      <Bloom x={222} y={206} r={26} petal={ink.apricot} heart={ink.gold} />
      <Bloom x={201} y={168} r={24} petal={ink.peach} heart={ink.apricot} />
    </g>
  );
}

const art: Record<ArtName, { label: string; draw: () => ReactElement }> = {
  cake: { label: "Illustration of a round birthday cake with pecans and three candles on a stand", draw: Cake },
  garden: { label: "Illustration of a full garden bouquet wrapped in kraft paper", draw: Garden },
  petite: { label: "Illustration of a small three-bloom bouquet wrapped in kraft paper", draw: Petite },
};

export function Art({ name, decorative = false }: { name: ArtName; decorative?: boolean }) {
  const { label, draw: Draw } = art[name];
  return (
    <svg
      className={`art art--${name}`}
      viewBox="0 0 400 400"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    >
      <Draw />
    </svg>
  );
}
