import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  const cols = [
    {
      title: 'Quick Links',
      links: [['About Us', '/pages/about'], ['Products', '/collections/all'], ['Contact', '/pages/contact'], ['FAQ', '/pages/faq']],
    },
    {
      title: 'Support',
      links: [['Shipping Info', '/pages/shipping'], ['Returns', '/pages/returns'], ['Warranty', '/pages/warranty'], ['Privacy Policy', '/pages/privacy']],
    },
  ];

  return (
    <footer className="bg-dark-alt border-t border-primary/10 pt-16 pb-8 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div>
          <h3 className="font-orbitron text-xl mb-6 text-primary">TechVerse</h3>
          <p className="text-muted leading-relaxed">
            Your trusted destination for premium electronics. We bring cutting-edge technology to your fingertips.
          </p>
        </div>

        {cols.map(col => (
          <div key={col.title}>
            <h3 className="font-orbitron text-xl mb-6 text-primary">{col.title}</h3>
            <ul className="space-y-3 list-none">
              {col.links.map(([text, href]) => (
                <li key={text}>
                  <Link href={href} className="footer-link">{text}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-orbitron text-xl mb-6 text-primary">Contact</h3>
          <ul className="space-y-3 list-none text-muted">
            {[['📍', '123 Tech Street, Silicon Valley'], ['📞', '+1 (555) 123-4567'], ['✉️', 'support@techverse.com'], ['🕐', '24/7 Support']].map(([icon, text]) => (
              <li key={text}>{icon} {text}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-primary/10 text-center text-muted">
        <p>© {year} TechVerse. All rights reserved.</p>
      </div>
    </footer>
  );
}
