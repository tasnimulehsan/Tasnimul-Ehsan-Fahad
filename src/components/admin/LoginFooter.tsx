export default function LoginFooter() {
  return (
    <div
      style={{
        marginTop: '1.75rem',
        paddingTop: '1rem',
        borderTop: '1px solid var(--theme-elevation-100, #e5e7eb)',
        display: 'flex',
        gap: '0.6rem',
        alignItems: 'flex-start',
        justifyContent: 'center',
        textAlign: 'left',
        maxWidth: 420,
        marginLeft: 'auto',
        marginRight: 'auto',
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0, marginTop: 2 }}
      >
        <path
          d="M12 2.5 4.5 5v6c0 4.6 3.2 8.7 7.5 10.5C16.3 19.7 19.5 15.6 19.5 11V5L12 2.5Z"
          stroke="#7c3aed"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect x="9" y="10.5" width="6" height="5" rx="1" fill="#7c3aed" />
        <path d="M10.2 10.5V9a1.8 1.8 0 0 1 3.6 0v1.5" stroke="#7c3aed" strokeWidth="1.6" />
      </svg>
      <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55, opacity: 0.8 }}>
        <strong>Protected area — authorized access only.</strong>
        <br />
        This system is secured with captcha verification, two-factor authentication, and login
        monitoring. Unauthorized access attempts are logged.
      </p>
    </div>
  )
}
