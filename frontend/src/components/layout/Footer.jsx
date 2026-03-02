import { Link } from 'react-router-dom';
import { BRAND } from '../../utils/constants';

const footerLinks = {
  Product: [
    { label: 'Features', to: '/features' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Book a Demo', href: BRAND.bookingUrl },
  ],
  Solutions: [
    { label: 'Dental Practices', to: '/solutions/dentists' },
    { label: 'Law Firms', to: '/solutions/lawyers' },
    { label: 'Commercial Construction', to: '/solutions/commercial-construction' },
    { label: 'Janitorial Companies', to: '/solutions/janitorial' },
  ],
  Company: [
    { label: 'Contact', to: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface-900 border-t border-surface-600">
      <div className="container-wide py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-xl font-bold gradient-text">{BRAND.name}</span>
            <p className="mt-3 text-sm text-gray-500 leading-relaxed">
              {BRAND.tagline}
            </p>
            <a
              href={`mailto:${BRAND.contactEmail}`}
              className="mt-3 inline-block text-sm text-gray-400 hover:text-brand-400 transition-colors"
            >
              {BRAND.contactEmail}
            </a>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-surface-700 text-center">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
