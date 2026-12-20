interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <path
        d="M9.5 9.2c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.4c.1.2.1.5-.1.7l-.4.5c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2.1 2.1.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.7-.1l1.3.7c.2.1.4.3.4.6 0 .5-.3 1.1-.9 1.4-.5.3-1.2.4-2 .2a8.2 8.2 0 0 1-3.3-1.8 8.4 8.4 0 0 1-2.1-3.1c-.3-.8-.2-1.6.3-2.2Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
