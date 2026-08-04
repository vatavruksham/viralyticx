import { useId } from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '', showText = true }) {
  const gradientId = useId();

  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
      {/* Viralyticx mark: content calendar card + upward growth arrow */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="8" y="16" width="40" height="38" rx="7" fill={`url(#${gradientId})`} />
        <rect x="8" y="16" width="40" height="10" rx="7" fill="white" opacity="0.22" />
        <rect x="16" y="10" width="3.4" height="9" rx="1.7" fill="white" opacity="0.85" />
        <rect x="36.6" y="10" width="3.4" height="9" rx="1.7" fill="white" opacity="0.85" />
        <rect x="15" y="32" width="6.5" height="6.5" rx="1.6" fill="white" opacity="0.9" />
        <rect x="24.75" y="32" width="6.5" height="6.5" rx="1.6" fill="white" opacity="0.5" />
        <rect x="34.5" y="32" width="6.5" height="6.5" rx="1.6" fill="white" opacity="0.5" />
        <rect x="15" y="42" width="6.5" height="6.5" rx="1.6" fill="white" opacity="0.5" />
        <rect x="24.75" y="42" width="6.5" height="6.5" rx="1.6" fill="white" opacity="0.9" />
        <path
          d="M42 26 L57 11"
          stroke="white"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M46 10 L58 10 L58 22"
          stroke="white"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <defs>
          <linearGradient
            id={gradientId}
            x1="8"
            y1="10"
            x2="58"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#f59e0b" />
            <stop offset="1" stopColor="#fb7185" />
          </linearGradient>
        </defs>
      </svg>

      {showText && (
        <span className="text-xl font-display font-bold gradient-text tracking-tight">
          Viralyticx
        </span>
      )}
    </Link>
  );
}
