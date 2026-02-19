import { Github, Linkedin, Twitter } from 'lucide-react';

const links = {
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Team', href: '#team' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],
  Services: [
    { label: 'Web Development', href: '#services' },
    { label: 'Mobile Apps', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
    { label: 'Cloud & DevOps', href: '#services' },
    { label: 'E-Commerce', href: '#services' },
  ],
  Work: [
    { label: 'Portfolio', href: '#work' },
    { label: 'Case Studies', href: '#work' },
    { label: 'Testimonials', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#070709] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03] select-none">
        <span className="font-display font-900 text-[25vw] leading-none text-white whitespace-nowrap">
          DEVSTUDIO
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Top row */}
        <div className="grid grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-[#C6FF00] rounded-sm flex items-center justify-center">
                <span className="text-black font-bold text-sm font-mono">DS</span>
              </div>
              <span className="font-display font-700 text-lg tracking-wide text-cream">DevStudio</span>
            </div>
            <p className="text-white/35 font-body text-sm leading-relaxed max-w-xs mb-8">
              A collective of senior developers at India's top tech companies, building exceptional digital products for ambitious clients.
            </p>
            <div className="flex items-center gap-3">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:border-[#C6FF00]/50 hover:text-[#C6FF00] transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="col-span-6 lg:col-span-2">
              <div className="font-mono text-xs text-white/30 uppercase tracking-widest mb-5">
                {category}
              </div>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-white/45 text-sm font-body hover:text-[#C6FF00] transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="col-span-12 lg:col-span-4">
            <div className="font-mono text-xs text-white/30 uppercase tracking-widest mb-5">
              Stay Updated
            </div>
            <p className="text-white/35 text-sm font-body mb-4">
              Occasional updates on projects, tech insights, and availability.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-cream font-body text-sm placeholder-white/20 focus:outline-none focus:border-[#C6FF00]/40 transition-all"
              />
              <button className="px-5 py-2.5 bg-[#C6FF00] text-black font-display font-700 text-xs rounded-xl hover:bg-white transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-white/20">
            © {new Date().getFullYear()} DevStudio Collective. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <a key={item} href="#" className="font-mono text-xs text-white/20 hover:text-white/50 transition-colors">
                {item}
              </a>
            ))}
          </div>
          <p className="font-mono text-xs text-white/20">
            Made with ❤️ in Bangalore
          </p>
        </div>
      </div>
    </footer>
  );
}
