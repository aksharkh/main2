import { useState } from 'react';
import { projects } from '../data/index.js';
import { ExternalLink } from 'lucide-react';

const filters = ['All', 'cafe', 'saas', 'ecommerce', 'web', 'mobile'];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.type === activeFilter);

  return (
    <section id="work" className="py-24 lg:py-40 bg-[#0A0A10] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] rounded-full bg-[#7B61FF]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">Our Work</span>
              <div className="h-px flex-1 max-w-24 bg-[#C6FF00]/30" />
            </div>
            <h2 className="font-display font-800 text-4xl lg:text-6xl text-cream leading-[1.05] tracking-tight">
              Projects that
              <br />
              <span className="text-[#C6FF00]">speak for themselves.</span>
            </h2>
          </div>
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-full font-mono text-xs tracking-wider uppercase transition-all duration-300 ${
                  activeFilter === f
                    ? 'bg-[#C6FF00] text-black'
                    : 'border border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="project-card group relative rounded-2xl overflow-hidden bg-[#0E0E14] border border-white/5 hover:border-white/20"
              data-hover
            >
              {/* Card visual area */}
              <div
                className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
              >
                {/* Decorative circles */}
                <div
                  className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20"
                  style={{ background: project.color }}
                />
                <div
                  className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full opacity-10"
                  style={{ background: project.color }}
                />

                {/* Project Title Display */}
                <div className="text-center px-6 relative z-10">
                  <div
                    className="font-display font-800 text-3xl leading-tight"
                    style={{ color: project.color }}
                  >
                    {project.title}
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-2 px-5 py-3 bg-[#C6FF00] text-black font-display font-700 text-xs rounded-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View Live <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Card content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display font-700 text-base text-cream mb-1 group-hover:text-[#C6FF00] transition-colors">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-white/30 uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-white/20">{project.year}</span>
                </div>

                <p className="text-white/40 text-xs font-body leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2.5 py-1 bg-white/5 text-white/40 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-sm text-white/40 hover:text-[#C6FF00] transition-colors border-b border-white/10 hover:border-[#C6FF00]/30 pb-1"
          >
            Have a project in mind? Let's talk →
          </a>
        </div>
      </div>
    </section>
  );
}
