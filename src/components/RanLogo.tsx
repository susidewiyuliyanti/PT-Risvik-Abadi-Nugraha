interface RanLogoProps {
  className?: string;
  tone?: 'dark' | 'light';
}

export function RanLogo({className = 'h-9 w-9', tone = 'dark'}: RanLogoProps) {
  const ringColor = tone === 'dark' ? '#B45309' : '#F59E0B';
  const letterColor = tone === 'dark' ? '#0F2744' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke={ringColor} strokeWidth="3.2" />
      <circle cx="32" cy="32" r="23" stroke={ringColor} strokeWidth="1.6" />
      <rect
        x="7"
        y="22"
        width="50"
        height="20"
        rx="2"
        fill={tone === 'dark' ? '#F7F8FA' : '#091526'}
      />
      <text
        x="32"
        y="37.5"
        textAnchor="middle"
        fill={letterColor}
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="17"
        letterSpacing="1.5"
      >
        RAN
      </text>
      <line x1="12" y1="42" x2="52" y2="42" stroke={ringColor} strokeWidth="2.2" />
    </svg>
  );
}
