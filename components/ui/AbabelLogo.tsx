interface AbabelLogoProps {
  size?: number;
  color?: string;
  className?: string;
}

export default function AbabelLogo({ size = 56, color = "#C9A84C", className }: AbabelLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Ababeel bird logo"
    >
      {/* Concentric diamond/square frames — geometric background element */}
      <g stroke={color} fill="none" strokeWidth="1.5" opacity="0.6">
        {/* Outermost square rotated 45° */}
        <path d="M100 30 L170 100 L100 170 L30 100 Z" />
        {/* Second */}
        <path d="M100 42 L158 100 L100 158 L42 100 Z" />
        {/* Third */}
        <path d="M100 54 L146 100 L100 146 L54 100 Z" />
        {/* Fourth */}
        <path d="M100 66 L134 100 L100 134 L66 100 Z" />
        {/* Fifth (innermost) */}
        <path d="M100 78 L122 100 L100 122 L78 100 Z" />
      </g>

      {/* Bird — stylized swift/ababeel in upward flight */}
      <g fill={color}>
        {/* Head */}
        <ellipse cx="138" cy="62" rx="9" ry="8" />
        {/* Beak — pointing upper right */}
        <path d="M145 56 L162 46 L148 60 Z" />
        {/* Body */}
        <path d="M105 85 C112 78, 122 70, 133 65 C128 72, 118 80, 112 88 Z" />
        {/* Upper wing — large sweep to the left */}
        <path d="M112 80 C100 72, 80 62, 55 58 C68 64, 84 74, 96 84 Z" />
        {/* Secondary upper wing */}
        <path d="M96 84 C82 76, 65 66, 46 60 C58 68, 76 78, 88 88 Z" />
        {/* Lower wing */}
        <path d="M112 88 C104 96, 92 106, 80 112 C88 102, 100 94, 108 88 Z" />
        {/* Tail — elegant forked swallow tail pointing lower-left */}
        <path d="M82 112 C70 124, 52 140, 40 148 C52 136, 68 122, 78 110 Z" />
        <path d="M80 114 C72 130, 62 150, 56 162 C62 148, 72 130, 78 114 Z" />
        {/* Body fill connecting head to wings */}
        <path d="M132 66 C126 72, 116 82, 108 90 C104 88, 100 86, 96 84 C100 78, 110 70, 120 64 Z" />
      </g>
    </svg>
  );
}
