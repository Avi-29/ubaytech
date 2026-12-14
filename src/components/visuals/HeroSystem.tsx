/**
 * Hero visual: the actual shape of a system Ubaytech runs in production.
 * Devices, apps and portals feed an ERP core, which drives payroll,
 * inventory, production and fleet, backed by PostgreSQL.
 * Pure SVG + CSS animation; no client JavaScript.
 */

type Node = { id: string; x: number; y: number; w: number; label: string; sub: string };

const inputs: Node[] = [
  { id: "zk", x: 24, y: 64, w: 142, label: "ZKTeco devices", sub: "ADMS push" },
  { id: "app", x: 24, y: 214, w: 142, label: "Flutter app", sub: "JWT · REST" },
  { id: "portal", x: 24, y: 364, w: 142, label: "Portal & web", sub: "Role-based" },
];

const outputs: Node[] = [
  { id: "payroll", x: 434, y: 40, w: 142, label: "Payroll", sub: "Shift-based" },
  { id: "inventory", x: 434, y: 146, w: 142, label: "Inventory", sub: "Multi-UoM stock" },
  { id: "production", x: 434, y: 252, w: 142, label: "Production", sub: "Step tracking" },
  { id: "fleet", x: 434, y: 358, w: 142, label: "Fleet", sub: "100+ vehicles" },
];

const H = 50;
const CORE = { x: 228, y: 180, w: 144, h: 120 };

function inPath(n: Node, i: number) {
  const sx = n.x + n.w;
  const sy = n.y + H / 2;
  const ty = CORE.y + 30 + i * 30;
  const mx = (sx + CORE.x) / 2;
  return `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${CORE.x},${ty}`;
}
function outPath(n: Node, i: number) {
  const sx = CORE.x + CORE.w;
  const sy = CORE.y + 24 + i * 24;
  const ty = n.y + H / 2;
  const mx = (sx + n.x) / 2;
  return `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${n.x},${ty}`;
}
const dbPath = `M${CORE.x + CORE.w / 2},${CORE.y + CORE.h} L${CORE.x + CORE.w / 2},430`;

function Box({ n, accent }: { n: Node; accent?: boolean }) {
  return (
    <g>
      <rect
        x={n.x}
        y={n.y}
        width={n.w}
        height={H}
        rx={10}
        fill="#16161a"
        stroke={accent ? "rgb(225 35 43 / 0.55)" : "#2c2c32"}
      />
      <circle cx={n.x + 16} cy={n.y + H / 2} r={3.5} fill={accent ? "#e1232b" : "#1f9d63"} className="animate-pulse-soft" />
      <text x={n.x + 30} y={n.y + 22} fill="#f2f2f3" fontSize="13" fontWeight="500" letterSpacing="-0.01em">
        {n.label}
      </text>
      <text x={n.x + 30} y={n.y + 38} fill="#8d8c93" fontSize="10.5" fontFamily="var(--font-geist-mono)">
        {n.sub}
      </text>
    </g>
  );
}

export function HeroSystem() {
  const inPaths = inputs.map(inPath);
  const outPaths = outputs.map(outPath);
  const all = [...inPaths, ...outPaths, dbPath];

  return (
    <figure className="relative">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-night-line bg-night shadow-[0_40px_120px_-40px_rgb(11_11_12/0.55)]">
        <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <div className="relative flex items-center justify-between border-b border-night-line px-5 py-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-night-muted">
            system map · manufacturing erp
          </p>
          <span className="flex items-center gap-1.5 font-mono text-[0.68rem] text-ok">
            <span className="size-1.5 rounded-full bg-ok animate-pulse-soft" aria-hidden />
            live
          </span>
        </div>

        <svg
          viewBox="0 0 600 470"
          className="relative block h-auto w-full"
          role="img"
          aria-labelledby="hero-system-title hero-system-desc"
        >
          <title id="hero-system-title">System architecture of a production ERP</title>
          <desc id="hero-system-desc">
            ZKTeco biometric devices, a Flutter mobile app and a web portal send data to an ERP core, which drives
            payroll, inventory, production and fleet modules on a PostgreSQL database.
          </desc>

          {/* connections */}
          {all.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="#2c2c32" strokeWidth="1.25" />
              <path
                d={d}
                fill="none"
                stroke="#e1232b"
                strokeOpacity="0.75"
                strokeWidth="1.25"
                strokeDasharray="4 8"
                className="animate-dash"
                style={{ animationDelay: `${i * -0.3}s` }}
              />
            </g>
          ))}

          {/* travelling packets (hidden when motion is reduced) */}
          {all.map((d, i) => (
            <circle
              key={`p-${i}`}
              r="2.6"
              fill="#fff"
              className="motion-reduce:hidden"
              style={{
                offsetPath: `path("${d}")`,
                animation: `packet ${2.6 + (i % 3) * 0.6}s ${i * 0.45}s linear infinite`,
              }}
            />
          ))}

          {inputs.map((n) => (
            <Box key={n.id} n={n} />
          ))}
          {outputs.map((n) => (
            <Box key={n.id} n={n} accent />
          ))}

          {/* core */}
          <g>
            <rect x={CORE.x - 6} y={CORE.y - 6} width={CORE.w + 12} height={CORE.h + 12} rx={20} fill="none" stroke="rgb(225 35 43 / 0.25)" />
            <rect x={CORE.x} y={CORE.y} width={CORE.w} height={CORE.h} rx={16} fill="#e1232b" />
            <text x={CORE.x + 18} y={CORE.y + 32} fill="#fff" fontSize="11" fontFamily="var(--font-geist-mono)" opacity="0.8">
              ERP CORE
            </text>
            <text x={CORE.x + 18} y={CORE.y + 62} fill="#fff" fontSize="24" fontWeight="600" letterSpacing="-0.03em">
              Business
            </text>
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x={CORE.x + 18 + (i % 4) * 28}
                y={CORE.y + 78 + Math.floor(i / 4) * 14}
                width={22}
                height={8}
                rx={2}
                fill="#fff"
                opacity={0.25 + (i % 3) * 0.2}
              />
            ))}
          </g>

          {/* database */}
          <g>
            <rect x={CORE.x + 2} y={430} width={CORE.w - 4} height={30} rx={8} fill="#16161a" stroke="#2c2c32" />
            <text x={CORE.x + CORE.w / 2} y={449} textAnchor="middle" fill="#cfcfd3" fontSize="11.5" fontFamily="var(--font-geist-mono)">
              PostgreSQL · backups
            </text>
          </g>
        </svg>

        {/* event flow strip */}
        <ol className="relative grid grid-cols-2 gap-px border-t border-night-line bg-night-line font-mono text-[0.66rem] sm:grid-cols-4">
          {["device punch", "shift pairing", "attendance", "payroll line"].map((e, i) => (
            <li key={e} className={`flex items-center gap-2 bg-night px-4 py-3 ${i === 3 ? "text-brand" : "text-night-muted"}`}>
              <span className="text-white/30">{String(i + 1).padStart(2, "0")}</span>
              {e}
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="sr-only">
        Architecture diagram of a manufacturing ERP built by Ubaytech.
      </figcaption>
    </figure>
  );
}
