type IconProps = { size?: number; strokeWidth?: number; className?: string };

const base = (size: number, strokeWidth: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className,
});

export const SearchIcon = ({ size = 18, strokeWidth = 1.6, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

export const PlusIcon = ({ size = 16, strokeWidth = 2, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = ({ size = 16, strokeWidth = 2, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M5 12h14" />
  </svg>
);

export const CheckIcon =({ size = 16, strokeWidth = 2, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M5 12l5 5 9-10" />
  </svg>
);

export const ArrowUpRight = ({ size = 16, strokeWidth = 1.8, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

export const HeartIcon = ({ size = 18, strokeWidth = 1.5, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
  </svg>
);

export const TruckIcon = ({ size = 28, strokeWidth = 1.4, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="1.6" />
    <circle cx="17" cy="18" r="1.6" />
  </svg>
);

export const LongArrow = ({ className }: { className?: string }) => (
  <svg
    width="22"
    height="10"
    viewBox="0 0 22 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    aria-hidden
    className={className}
  >
    <path d="M0 5h21M17 1l4 4-4 4" />
  </svg>
);

export const CommentIcon = ({ size = 18, strokeWidth = 1.7, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12z" />
  </svg>
);

export const MenuIcon = ({ size = 20, strokeWidth = 1.7, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const BagIcon = ({ size = 18, strokeWidth = 1.6, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const ShieldIcon = ({ size = 22, strokeWidth = 1.5, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const CashIcon = ({ size = 22, strokeWidth = 1.5, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M6.5 9.5v.01M17.5 14.5v.01" />
  </svg>
);

export const ReturnIcon = ({ size = 22, strokeWidth = 1.5, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M9 14L4 9l5-5" />
    <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
  </svg>
);

export const CloseIcon =({ size = 18, strokeWidth = 1.8, className }: IconProps) => (
  <svg {...base(size, strokeWidth, className)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
