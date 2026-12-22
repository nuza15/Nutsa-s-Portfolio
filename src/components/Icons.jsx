const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Download = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" {...p}><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></svg>
)
export const Arrow = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const Check = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)

export const SocialIcon = ({ name }) => {
  switch (name) {
    case 'GitHub':
      return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" /></svg>
    case 'LinkedIn':
      return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
    case 'Instagram':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>
    case 'Facebook':
      return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.6c0-.85.2-1.3 1.5-1.3H17V2.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.5v3.4h2.8V22h3.7V11.9h2.8l.4-3.4H14z" /></svg>
    default:
      return null
  }
}

// Hobby and Snowy icons (used instead of emoji).
export const Volleyball = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" {...p}><circle cx="12" cy="12" r="9" /><path d="M12 3c2.5 3 3 7 1.5 10.5M21 12.5c-3.5.8-7.5-.2-10-2.8M4.5 17.5c1.5-3.5 4.8-5.8 8.5-6.3" /></svg>
)
export const Yarn = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" {...p}><circle cx="11" cy="12" r="8" /><path d="M5 8c4 0 9 3 12 8M4 13c3-1 8 1 10 6M9 4.5c3 2 6 6 7 11M18.5 17.5c1.5.5 2.5 1.5 3 3" /></svg>
)
export const Gamepad = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" {...p}><path d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3a2.5 2.5 0 0 1-4.3 1.2L15 15H9l-2 2.2A2.5 2.5 0 0 1 2.7 16l-.6-3A5 5 0 0 1 7 7z" /><path d="M7.5 10.5v3M6 12h3M15.5 11h.01M17.5 13h.01" /></svg>
)
export const Bag = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true" {...p}><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></svg>
)
export const Paw = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><ellipse cx="6" cy="10" rx="2.2" ry="2.8" /><ellipse cx="10" cy="6" rx="2.2" ry="2.8" /><ellipse cx="14.5" cy="6" rx="2.2" ry="2.8" /><ellipse cx="18.5" cy="10" rx="2.2" ry="2.8" /><path d="M12.2 11.5c3 0 5.8 3.6 5.8 6 0 1.8-1.6 2.5-3 2.1-1.1-.3-1.9-.8-2.8-.8s-1.7.5-2.8.8c-1.4.4-3-.3-3-2.1 0-2.4 2.8-6 5.8-6z" /></svg>
)
export const HOBBY_ICONS = { volleyball: Volleyball, yarn: Yarn, gamepad: Gamepad, bag: Bag }
