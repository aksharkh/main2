import { useEffect, useRef } from 'react';
import { ArrowDown, ExternalLink } from 'lucide-react';

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const spans = el.querySelectorAll('.word');
    spans.forEach((span, i) => {
      span.style.animationDelay = `${0.1 + i * 0.1}s`;
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-16 lg:pb-24 mesh-bg overflow-hidden">
      {/* Grid lines background */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(198,255,0,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(198,255,0,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-[#C6FF00]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-[#FF4D00]/5 blur-[100px] pointer-events-none" />

      {/* Top badge */}
      <div className="absolute top-28 lg:top-32 left-6 lg:left-12">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#C6FF00] animate-pulse" />
          <span className="section-label">Available for projects — 2025</span>
        </div>
      </div>

      {/* Right side decorative text */}
      <div
        className="absolute top-1/2 right-6 lg:right-12 -translate-y-1/2 hidden xl:block"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="font-mono text-xs tracking-widest text-white/20 uppercase">
          Scroll to explore ↓
        </span>
      </div>

      {/* Main content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-12 gap-4 items-end">
          <div className="col-span-12 lg:col-span-10">
            <div className="hero-title text-cream mb-8 leading-none">
              <div className="overflow-hidden mb-2">
                {"We Build".split("").map((char, i) => (
                  <span
                    key={i}
                    className="inline-block fade-up opacity-0"
                    style={{ animationDelay: `${0.1 + i * 0.03}s` }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </div>
              <div className="overflow-hidden">
                {"Digital".split("").map((char, i) => (
                  <span
                    key={i}
                    className="inline-block fade-up opacity-0 text-stroke"
                    style={{ animationDelay: `${0.4 + i * 0.03}s` }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
                <span className="inline-block w-4" />
                {"Excellence.".split("").map((char, i) => (
                  <span
                    key={i}
                    className="inline-block fade-up opacity-0 text-[#C6FF00] lime-text-glow"
                    style={{ animationDelay: `${0.7 + i * 0.03}s` }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-start lg:items-end gap-8 lg:gap-16">
              <p className="fade-up opacity-0 fade-up-delay-4 max-w-sm text-white/50 font-body text-base leading-relaxed">
                A collective of 6 elite developers working at Google, Microsoft, Amazon, and beyond — united to build extraordinary products for ambitious clients.
              </p>

              <div className="fade-up opacity-0 fade-up-delay-5 flex items-center gap-4">
                <a
                  href="#work"
                  className="flex items-center gap-2 px-7 py-4 bg-[#C6FF00] text-black font-display font-700 text-sm rounded-full hover:bg-white transition-all duration-300 group"
                >
                  View Our Work
                  <ExternalLink size={14} className="group-hover:rotate-12 transition-transform" />
                </a>
                <a
                  href="#team"
                  className="flex items-center gap-2 px-7 py-4 border border-white/20 text-cream font-display text-sm rounded-full hover:border-[#C6FF00] hover:text-[#C6FF00] transition-all duration-300"
                >
                  Meet the Team
                </a>
              </div>
            </div>
          </div>

          {/* Stats column */}
          <div className="col-span-12 lg:col-span-2 fade-up opacity-0 fade-up-delay-6 mt-12 lg:mt-0">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-6">
              {[
                { n: '50+', l: 'Projects' },
                { n: '30+', l: 'Clients' },
                { n: '6', l: 'Developers' },
              ].map((s) => (
                <div key={s.l}>
                  <div className="stat-number text-3xl text-[#C6FF00]">{s.n}</div>
                  <div className="font-mono text-xs text-white/40 tracking-wider uppercase mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom border line */}
        <div className="mt-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <a href="#about" className="flex items-center gap-2 text-white/30 hover:text-[#C6FF00] transition-colors text-xs font-mono tracking-widest uppercase">
            Scroll <ArrowDown size={12} className="animate-bounce" />
          </a>
          <div className="h-px flex-1 bg-white/10" />
        </div>
      </div>
    </section>
  );
}
