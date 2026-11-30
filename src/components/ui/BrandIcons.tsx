import { type SVGProps } from "react";

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function GoogleMapsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        fill="#EA4335"
      />
      <circle cx="12" cy="9" r="2.7" fill="#FFFFFF" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M16.002 3C8.832 3 3 8.832 3 16.002c0 2.293.6 4.53 1.737 6.504L3 29l6.658-1.747A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.17 29 16.002 29 8.832 23.17 3 16.002 3Z"
        fill="#25D366"
      />
      <path
        d="M22.36 19.33c-.34-.17-2.01-.99-2.32-1.1-.31-.12-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.25-.74.08-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.12-.23.06-.42-.03-.6-.08-.17-.77-1.85-1.05-2.53-.28-.66-.56-.57-.77-.58h-.65c-.23 0-.6.09-.91.43-.31.34-1.19 1.16-1.19 2.84 0 1.67 1.22 3.29 1.39 3.52.17.23 2.4 3.67 5.81 5.14.81.35 1.45.56 1.94.72.82.26 1.56.22 2.15.13.66-.1 2.01-.82 2.3-1.61.28-.8.28-1.48.2-1.62-.09-.14-.31-.23-.65-.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
