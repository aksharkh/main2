import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Team', href: '#team' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#070709]/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-[#C6FF00] rounded-sm flex items-center justify-center">
              <span className="text-black font-bold text-sm font-mono">DS</span>
            </div>
            <span className="font-display font-700 text-base tracking-wide text-cream">
              DevStudio
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-sm text-white/50 hover:text-[#C6FF00] transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="px-5 py-2.5 bg-[#C6FF00] text-black font-display font-700 text-sm rounded-full hover:bg-white transition-colors duration-300"
            >
              Hire Us
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-cream p-2"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#070709]/98 backdrop-blur-xl flex flex-col justify-center px-8 transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="space-y-6">
          {navLinks.map((link, i) => (
            <div key={link.label} style={{ animationDelay: `${i * 0.07}s` }}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block font-display font-800 text-4xl text-cream hover:text-[#C6FF00] transition-colors"
              >
                {link.label}
              </a>
            </div>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-block mt-8 px-8 py-4 bg-[#C6FF00] text-black font-display font-700 text-lg rounded-full"
          >
            Hire Us →
          </a>
        </div>
      </div>
    </>
  );
}
