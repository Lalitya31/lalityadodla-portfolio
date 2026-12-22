
import { useState } from 'react';

function ContactButton() {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    {
      name: 'LinkedIn',
      symbol: 'in',
      href: 'YOUR_LINKEDIN_URL',
    },
    {
      name: 'GitHub',
      symbol: '⌘',
      href: 'YOUR_GITHUB_URL',
    },
    {
      name: 'Email',
      symbol: '✉',
      href: 'mailto:YOUR_EMAIL_ADDRESS',
    },
  ];

  return (
    <div className="contact-widget">

      {isOpen && (
        <div className="contact-panel">

          <div className="contact-panel-heading">
            <span>✦</span>
            Let's connect!
          </div>

          <p>Find me around the internet.</p>

          <div className="contact-links">
            {contacts.map((contact) => (
              <a
                key={contact.name}
                href={contact.href}
                target={contact.name === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                <span className="contact-link-symbol">
                  {contact.symbol}
                </span>

                <span>{contact.name}</span>

                <span className="contact-arrow">↗</span>
              </a>
            ))}
          </div>

        </div>
      )}

      <button
        type="button"
        className={`contact-toggle ${isOpen ? 'contact-toggle-active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close contact menu' : 'Contact me'}
        aria-expanded={isOpen}
      >
        {isOpen ? '×' : '✉'}
      </button>

    </div>
  );
}

export default ContactButton;
