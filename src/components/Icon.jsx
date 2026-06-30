const paths = {
  pin: (
    <>
      <path d="M12 21s-7-6.4-7-11a7 7 0 0 1 14 0c0 4.6-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </>
  ),
  star: (
    <path d="M12 3.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 17.27l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L12 3.5z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  contact: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2.5" />
      <path d="M5 17a4 4 0 0 1 8 0" />
      <path d="M15 9h4M15 13h4" />
    </>
  ),
  share: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" />
    </>
  ),
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3M21 14v0M17 21h4v-4M14 21h0" />
    </>
  ),
  pix: (
    <path d="M12 3l4.5 4.5L12 12 7.5 7.5 12 3zm0 9l4.5 4.5L12 21l-4.5-4.5L12 12z" />
  ),
  whatsapp: (
    <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.8 12.2c-.2.3-.3.4-.1.9l.7 2.5-2.6-.7c-.4-.1-.6 0-.9.1A8 8 0 1 1 12 4zm-3 4c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7s1.5-.6 1.7-1.2c.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1-.7-.3-1.4-.6-2-1.4-.5-.6-.9-1.3-1-1.5-.1-.2 0-.4.1-.5l.4-.5c.1-.1.2-.3.2-.5s0-.4-.1-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: (
    <path d="M16 3c.3 2.2 1.8 3.9 4 4.2v3c-1.5 0-2.9-.5-4-1.3v5.8a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3.1a2.7 2.7 0 1 0 1.9 2.5V3H16z" />
  ),
  facebook: (
    <path d="M14 8.5V7c0-.8.2-1.2 1.3-1.2H17V3h-2.6C11.6 3 11 4.6 11 6.7v1.8H9v3h2V21h3v-9.5h2.4l.4-3H14z" />
  ),
  // novos ícones para substituir emojis
  paw: (
    <>
      <circle cx="7" cy="6.5" r="1.6" />
      <circle cx="12" cy="4.5" r="1.6" />
      <circle cx="17" cy="6.5" r="1.6" />
      <circle cx="4.8" cy="10.5" r="1.6" />
      <path d="M12 21c-3 0-6-2.5-6-5.5 0-1.8 1-3 2.5-3.5.7-.2 1.5-.3 3.5-.3s2.8.1 3.5.3C17 12.5 18 13.7 18 15.5c0 3-3 5.5-6 5.5z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 9h18" />
      <path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" strokeWidth="2.5" />
    </>
  ),
  ambulance: (
    <>
      <rect x="2" y="8" width="14" height="12" rx="2" />
      <path d="M16 12h2l3 4v4h-5" />
      <circle cx="6.5" cy="20" r="2" />
      <circle cx="14.5" cy="20" r="2" />
      <path d="M7 11v4M5 13h4" />
    </>
  ),
  mappin: (
    <>
      <path d="M12 21s-7-6.4-7-11a7 7 0 0 1 14 0c0 4.6-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  play: (
    <path d="M5 3l14 9-14 9V3z" />
  ),
  arrow: (
    <path d="M5 12h14M12 5l7 7-7 7" />
  ),
  check: (
    <path d="M20 6L9 17l-5-5" />
  ),
}

export default function Icon({ name, size = 22, className = '' }) {
  const p = paths[name]
  if (!p) return null
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {p}
    </svg>
  )
}
