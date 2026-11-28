interface LogoProps {
  size?: 'sm' | 'md';
}

export function Logo({ size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`${iconSize} inline-flex items-center justify-center rounded-xl bg-[var(--lm-accent)] text-[var(--lm-accent-on-fill)] shrink-0`}
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 19.5V6.5C4 5.39543 4.89543 4.5 6 4.5H10.5C11.6046 4.5 12.5 5.39543 12.5 6.5V19.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 6.5C12.5 5.39543 13.3954 4.5 14.5 4.5H18C19.1046 4.5 20 5.39543 20 6.5V19.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 10.5V13.5M10 9V15M15.5 9.5V14.5M17.5 11V13"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-display font-bold tracking-tight text-[var(--lm-text-primary)] ${textSize}`}
      >
        LearnMate
      </span>
    </span>
  );
}
