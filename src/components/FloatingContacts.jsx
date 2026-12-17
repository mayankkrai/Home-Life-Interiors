import { siteConfig } from "../siteData";

export default function FloatingContacts() {
  return (
    <nav className="floating-contact-buttons" aria-label="Quick contact">
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Home Life Interiors on WhatsApp"
        className="floating-contact-btn floating-whatsapp"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M4.1 17.3A9.5 9.5 0 1 1 7.2 20L2 21.6Z" />
          <path fill="currentColor" stroke="none" d="M8 6.7q.9-.3 1.3.5l1 2.3q.2.5-.3 1l-.7.8q1.2 2.3 3.8 3.3l1-1.2q.3-.4.9-.2l2.2 1q.6.3.4 1.1-.5 2.3-3 2.2c-3.6-.4-8.6-4.9-8.1-8.7q.2-1.3 1.5-2.1Z" />
        </svg>
        <span>WhatsApp</span>
      </a>

      <a
        href={`tel:${siteConfig.phoneE164}`}
        aria-label={`Call Home Life Interiors at ${siteConfig.phoneDisplay}`}
        className="floating-contact-btn floating-call"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
          <path d="M5 3h3l2 5-2.1 2.2a15 15 0 0 0 6 6L16 14l5 2v3a2 2 0 0 1-2.3 2A18 18 0 0 1 3 5.3 2 2 0 0 1 5 3Z" />
        </svg>
        <span>Call Now</span>
      </a>
    </nav>
  );
}
