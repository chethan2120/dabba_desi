import { cn } from "@/lib/utils";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-6 w-6 shrink-0", className)} aria-hidden="true">
      <path
        fill="#25D366"
        d="M12.04 2C6.58 2 2.15 6.43 2.15 11.89c0 1.74.46 3.44 1.33 4.94L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.89-4.43 9.89-9.89 0-2.64-1.03-5.12-2.9-6.99A9.82 9.82 0 0 0 12.04 2Z"
      />
      <path
        fill="#fff"
        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.14-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
      />
    </svg>
  );
}

export function TiffinArt({
  className,
  lidOpen = false,
}: {
  className?: string;
  lidOpen?: boolean;
}) {
  return (
    <svg viewBox="0 0 200 230" className={className} aria-hidden="true">
      <g
        style={{
          transform: lidOpen ? "translateY(-34px) rotate(-10deg)" : "none",
          transformOrigin: "100px 40px",
          transition: "transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
      >
        <rect x="78" y="8" width="44" height="16" rx="7" fill="#F0271D" stroke="#211C19" strokeWidth="5" />
        <rect x="46" y="22" width="108" height="30" rx="12" fill="#F5C400" stroke="#211C19" strokeWidth="5" />
      </g>
      <rect x="40" y="62" width="120" height="40" rx="12" fill="#FFE56A" stroke="#211C19" strokeWidth="5" />
      <rect x="40" y="110" width="120" height="40" rx="12" fill="#F5C400" stroke="#211C19" strokeWidth="5" />
      <rect x="40" y="158" width="120" height="46" rx="14" fill="#FFD84A" stroke="#211C19" strokeWidth="5" />
      <rect x="28" y="74" width="14" height="24" rx="4" fill="#211C19" />
      <rect x="158" y="74" width="14" height="24" rx="4" fill="#211C19" />
      <rect x="28" y="168" width="14" height="24" rx="4" fill="#211C19" />
      <rect x="158" y="168" width="14" height="24" rx="4" fill="#211C19" />
    </svg>
  );
}
