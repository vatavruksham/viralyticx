import { useId } from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '', showText = true }) {
  const gradientId = useId();

  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="48" height="48" rx="14" fill={`url(#${gradientId})`}/>
        <rect x="16" y="36" width="8" height="12" rx="2" fill="#fff" opacity="0.55"/>
        <rect x="28" y="28" width="8" height="20" rx="2" fill="#fff" opacity="0.8"/>
        <rect x="40" y="18" width="8" height="30" rx="2" fill="#fff"/>

        <defs>
          <linearGradient
            id={gradientId}
            x1="8"
            y1="8"
            x2="56"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#f59e0b" />
            <stop offset="1" stopColor="#fb7185" />
          </linearGradient>
        </defs>
      </svg>

      {showText && (
        <span className="text-xl font-display font-semibold tracking-tight text-ink">
          Viralyticx
        </span>
      )}
    </Link>
  );
}
