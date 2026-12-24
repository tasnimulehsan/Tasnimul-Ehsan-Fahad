/**
 * Visible "Log out" button for the Payload admin.
 *
 * Rendered in the top-right actions area and after the nav links so it is
 * easy to find on desktop and mobile. Links to Payload's built-in
 * /admin/logout view, which logs the user out and redirects to login.
 */
export default function LogoutLink() {
  return (
    <a
      href="/admin/logout"
      aria-label="Log out"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.45rem 0.9rem',
        margin: '0.25rem 0',
        borderRadius: '999px',
        border: '1px solid var(--theme-elevation-200, #d4d4d4)',
        background: 'var(--theme-elevation-50, transparent)',
        color: 'var(--theme-text, inherit)',
        fontSize: '0.875rem',
        fontWeight: 600,
        lineHeight: 1.2,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
      Log out
    </a>
  )
}
