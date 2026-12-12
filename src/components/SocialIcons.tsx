interface IconProps {
  className?: string;
}

export function SnapchatIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.2c-2.9 0-5 2-5 5.1 0 1 .1 2.1.2 2.7-.5.2-1 .3-1.4.2-.4-.1-.8.2-.8.6 0 .6.8.9 1.6 1.2.2.1.3.3.2.6-.5 1.4-1.7 2.5-3.1 2.9-.4.1-.6.4-.5.8.1.4.6.6 1.5.7.2 0 .4.2.4.5.1.4.3.7.7.7.6 0 1.2-.2 2-.2 1.1 0 1.8.8 3.2.8s2.1-.8 3.2-.8c.8 0 1.4.2 2 .2.4 0 .6-.3.7-.7 0-.3.2-.5.4-.5.9-.1 1.4-.3 1.5-.7.1-.4-.1-.7-.5-.8-1.4-.4-2.6-1.5-3.1-2.9-.1-.3 0-.5.2-.6.8-.3 1.6-.6 1.6-1.2 0-.4-.4-.7-.8-.6-.4.1-.9 0-1.4-.2.1-.6.2-1.7.2-2.7 0-3.1-2.1-5.1-5-5.1Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DiscordIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12.2a1.1 1.1 0 1 0 0 .01M15 12.2a1.1 1.1 0 1 0 0 .01" />
      <path d="M7.5 7.5c3.5-1 5.5-1 9 0" />
      <path d="M7 16.5c3.5 1 6.5 1 10 0" />
      <path d="M15.5 17c0 1 1.5 3 2 3 1.5 0 2.833-1.667 3.5-3 .667-1.667.5-5.833-1.5-11.5-1.457-1.015-3-1.34-4.5-1.5l-.972 1.923a11.913 11.913 0 0 0-4.053 0L9 4c-1.5.16-3.043.485-4.5 1.5-2 5.667-2.167 9.833-1.5 11.5.667 1.333 2 3 3.5 3 .5 0 2-2 2-3" />
    </svg>
  );
}
