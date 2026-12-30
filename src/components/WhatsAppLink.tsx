export function WhatsAppLink() {
  const message = "Hi Gurvani! I'd like to check your availability for makeup.";

  return (
    <a
      className="button whatsapp-link whatsapp-button"
      href={`https://wa.me/14375776329?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 21l1.4-5A9.3 9.3 0 1 1 8 19.6L3 21Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          fill="currentColor"
          d="M9 7c-.5-.1-1 .1-1.4.6-.8 1-.7 2.4.1 3.8 1.4 2.6 3.9 4.7 6.6 5.2 1.4.3 2.6-.7 2.8-1.9.1-.5-.1-.7-.4-.9l-2.1-1c-.3-.2-.6-.1-.8.2l-.9 1a8 8 0 0 1-3.3-3.1l.8-1c.2-.3.2-.5.1-.8l-.8-1.8C9.6 7.1 9.4 7 9 7Z"
        />
      </svg>
      Message on WhatsApp
    </a>
  );
}
