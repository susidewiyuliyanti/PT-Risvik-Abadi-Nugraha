interface RanLogoProps {
  className?: string;
  tone?: 'dark' | 'light';
}

const LOGO_SRC = '/assets/aistudio/WhatsApp_Image_2026-12-08_at_00.24.51_45d85be1.png';

export function RanLogo({className = 'h-10 w-10', tone = 'dark'}: RanLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${
        tone === 'light' ? 'rounded-lg bg-white p-1 shadow-xs' : 'rounded-md'
      } ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt="Logo PT. Risvik Abadi Nugraha (RAN)"
        className="h-full w-full object-contain"
      />
    </span>
  );
}

