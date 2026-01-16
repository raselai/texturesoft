'use client'

import Link from 'next/link'

const footerLinks = {
  services: [
    { label: 'Web Development', href: '/services#web' },
    { label: 'App Development', href: '/services#app' },
    { label: 'AI Solutions', href: '/services#ai' },
    { label: 'Content Creation', href: '/services#content' },
    { label: 'Digital Marketing', href: '/services#marketing' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Work', href: '/work' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  social: [
    { label: 'Twitter', href: 'https://twitter.com/texturesoft' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/texturesoft' },
    { label: 'Instagram', href: 'https://instagram.com/texturesoft' },
    { label: 'Dribbble', href: 'https://dribbble.com/texturesoft' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-bone border-t border-charcoal/10">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mint to-cyan flex items-center justify-center">
                <span className="text-charcoal font-bold text-lg">T</span>
              </div>
              <span className="font-semibold text-charcoal text-lg">
                Texture
              </span>
            </Link>
            <p className="text-charcoal/60 mb-6 max-w-xs">
              We craft digital experiences that convert. Your success is our
              code.
            </p>
            <div className="flex gap-4">
              {footerLinks.social.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-charcoal/5 flex items-center justify-center hover:bg-charcoal/10 transition-colors"
                  aria-label={link.label}
                >
                  <span className="text-charcoal/60 text-sm">
                    {link.label[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-charcoal/60 hover:text-charcoal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-charcoal/60 hover:text-charcoal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-charcoal mb-4">Stay Updated</h4>
            <p className="text-charcoal/60 mb-4 text-sm">
              Subscribe to our newsletter for the latest insights and updates.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-full bg-white border border-charcoal/10 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-mint transition-colors text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-charcoal text-white rounded-full text-sm font-medium hover:bg-charcoal/90 transition-colors shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-charcoal/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-charcoal/50">
            © {new Date().getFullYear()} Texture Software. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-charcoal/50">
            <Link href="/privacy" className="hover:text-charcoal transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-charcoal transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
