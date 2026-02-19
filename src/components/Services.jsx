import { useState } from 'react';
import { services } from '../data/index.js';
import { ArrowUpRight } from 'lucide-react';

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" className="py-24 lg:py-40 relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-12 gap-8 mb-16 lg:mb-24">
          <div className="col-span-12 lg:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">What We Do</span>
              <div className="h-px flex-1 max-w-24 bg-[#C6FF00]/30" />
            </div>
            <h2 className="font-display font-800 text-4xl lg:text-6xl text-cream leading-[1.05] tracking-tight">
              Services built for
              <br />
              <span className="text-[#C6FF00]">real outcomes.</span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 flex items-end">
            <p className="text-white/40 font-body leading-relaxed">
              We don't do generic. Every service is delivered by the team member who's done it hundreds of times at scale — at the world's leading tech companies.
            </p>
          </div>
        </div>

        {/* Services list */}
        <div className="space-y-0">
          {services.map((service, i) => (
            <div
              key={service.number}
              className={`service-card group flex flex-col lg:flex-row items-start lg:items-center gap-6 py-8 lg:py-10 border-t transition-all duration-300 cursor-none relative overflow-hidden ${
                hovered === i ? 'border-[#C6FF00]/30' : 'border-white/5'
              }`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
              }}
              data-hover
            >
              {/* Number */}
              <span
                className={`font-mono text-xs tracking-widest transition-colors duration-300 w-8 flex-shrink-0 ${
                  hovered === i ? 'text-[#C6FF00]' : 'text-white/20'
                }`}
              >
                {service.number}
              </span>

              {/* Title */}
              <h3
                className={`font-display font-800 text-2xl lg:text-4xl transition-all duration-300 w-full lg:w-1/3 flex-shrink-0 ${
                  hovered === i ? 'text-[#C6FF00] translate-x-2' : 'text-cream'
                }`}
                style={{ transform: hovered === i ? 'translateX(8px)' : 'translateX(0)' }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-white/40 font-body text-sm leading-relaxed flex-1">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 lg:w-56 flex-shrink-0">
                {service.tags.map((tag) => (
                  <span key={tag} className="tag-pill" style={{ opacity: hovered === i ? 1 : 0.5 }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div
                className={`transition-all duration-300 flex-shrink-0 ${
                  hovered === i ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#C6FF00] flex items-center justify-center">
                  <ArrowUpRight size={16} className="text-black" />
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-white/5" />
        </div>
      </div>
    </section>
  );
}
