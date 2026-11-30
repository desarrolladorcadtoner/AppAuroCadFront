import type { CSSProperties } from "react";

// Nombres de icono permitidos en los componentes del portal.
export type IconName =
  | "home"
  | "grid"
  | "star"
  | "bell"
  | "help"
  | "logout"
  | "chevron"
  | "search"
  | "users"
  | "folder"
  | "coins"
  | "invoice"
  | "truck"
  | "trend"
  | "chart"
  | "monitor"
  | "settings"
  | "shield"
  | "bank"
  | "clipboard"
  | "report"
  | "close"
  | "check"
  | "user"
  | "wrench"
  | "arrow";

// Dibujo SVG asociado a cada nombre de icono.
const paths: Record<IconName, React.ReactNode> = {
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v12h5v-7h4v7h5V9" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  star: <path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9Z" />,
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4M12 2v1" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2.5M12 17h.01" />
    </>
  ),
  logout: (
    <>
      <path d="M10 3H4v18h6M14 8l5 4-5 4M8 12h13" />
    </>
  ),
  chevron: <path d="m9 5 7 7-7 7" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  users: (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M6 21v-2a6 6 0 0 1 12 0v2M3 10a3 3 0 0 1 3-5M21 10a3 3 0 0 0-3-5M2 20v-2a5 5 0 0 1 3-4M22 20v-2a5 5 0 0 0-3-4" />
    </>
  ),
  folder: <path d="M3 19V5h7l2 3h9v3M3 20l3-9h17l-3 9Z" />,
  coins: (
    <>
      <ellipse cx="9" cy="6" rx="6" ry="3" />
      <path d="M3 6v5c0 1.7 2.7 3 6 3M3 11v5c0 1.7 2.7 3 6 3M15 6v3" />
      <circle cx="16" cy="16" r="6" />
      <path d="M18 13.5h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3H14M16 12v8" />
    </>
  ),
  invoice: (
    <>
      <path d="M14 3H4v18h16V9Z" />
      <path d="M14 3v6h6M7 8h3M7 12h5M7 16h4M16 12v8M18 13h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3H14" />
    </>
  ),
  truck: (
    <>
      <path d="M2 6h12v12H2ZM14 10h4l4 5v3h-8M18 10v5h4" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </>
  ),
  trend: (
    <>
      <path d="M3 21h19M5 17v-5h3v5M11 17V9h3v8M17 17V6h3v11M3 8l6-5 5 2 7-4M17 1h4v4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20v-6h3v6ZM11 20V9h3v11ZM18 20V3h3v17Z" fill="currentColor" stroke="none" />
    </>
  ),
  monitor: (
    <>
      <rect x="2" y="4" width="20" height="14" rx="1.5" />
      <path d="M8 22h8M12 18v4M6 14v-1a3 3 0 0 1 6 0v1M15 8h4M15 11h4M15 14h3" />
      <circle cx="9" cy="8" r="1.5" />
    </>
  ),
  settings: (
    <>
      <path
        d="m10 2-1 3-3 1-3-1-2 4 3 2v3l-2 2 2 4 3-1 3 1 1 3h4l1-3 3-1 3 1 2-4-3-2v-3l2-2-2-4-3 1-3-1-1-3Z"
        transform="translate(0 -1) scale(.96)"
      />
      <circle cx="12" cy="11.5" r="4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2c3 3 6 4 9 4v6c0 5-4 8-9 11-5-3-9-6-9-11V6c3 0 6-1 9-4Z" />
      <rect x="8" y="10" width="8" height="7" rx="1" />
      <path d="M10 10V8a2 2 0 0 1 4 0v2M12 13v1" />
    </>
  ),
  bank: (
    <>
      <path d="m2 8 10-6 10 6ZM3 21h18M4 18h16M6 10v8M10 10v8M14 10v8M18 10v8" />
    </>
  ),
  clipboard: (
    <>
      <path d="M8 4H4v18h16V4h-4" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="m7 11 1 1 2-3M13 11h4M7 17l1 1 2-3M13 17h4" />
    </>
  ),
  report: (
    <>
      <path d="M15 2H4v20h16V7Z" />
      <path d="M15 2v6h5M8 15h2v3H8ZM13 12h2v6h-2ZM8 7h3M8 10h2" />
      <path d="M7 21h10" />
    </>
  ),
  close: <path d="m6 6 12 12M6 18 18 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 22v-2a8 8 0 0 1 16 0v2" />
    </>
  ),
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.7 6.7a2.1 2.1 0 0 1-3-3l6.7-6.7a6 6 0 0 1 7.9-7.9z" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
};

// Renderiza un icono SVG reutilizable con tamaño y clase opcionales.
export function Icon({
  name,
  size = 24,
  className = "",
  style,
}: {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
