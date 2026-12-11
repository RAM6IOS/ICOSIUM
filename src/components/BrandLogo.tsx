import {useState} from 'react';

const LOCAL_LOGO_PATH =
  '/assets/aistudio/799346803_18093375752633435_1643186998835360668_n_cf0d00da.jpg';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export function BrandLogo({
  className = 'h-10 w-auto object-contain',
  alt = 'ICOSIUM School Logo',
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="inline-flex items-center gap-2 font-display font-bold text-primary tracking-tight select-none"
        dir="ltr"
        aria-label={alt}
      >
        <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-primary text-on-primary text-sm font-bold">
          IC
        </span>
        <span className="text-lg text-primary-deep">ICOSIUM</span>
      </span>
    );
  }

  // The local logo image is 1:1 with horizontal wordmark centered in the middle band.
  // Framing it in a 3.2:1 landscape viewport with object-cover displays the wordmark crisply at full size.
  const heightClass = className.includes('h-20')
    ? 'h-20 w-64'
    : className.includes('h-12')
      ? 'h-12 w-40'
      : 'h-10 w-32';

  return (
    <span className={`inline-flex items-center justify-center overflow-hidden ${heightClass}`}>
      <img
        src={LOCAL_LOGO_PATH}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center"
      />
    </span>
  );
}
