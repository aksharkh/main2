import { useState } from 'react';
import { Github, Linkedin, ExternalLink } from 'lucide-react';
import { team } from '../data/index.js';

export default function Team() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="team" className="py-24 lg:py-40 bg-[#0A0A10] relative overflow-hidden">
      {/* BG text */}
      <div className="absolute top-16 left-0 right-0 flex justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display font-800 text-[20vw] text-white/[0.025] leading-none tracking-tighter whitespace-nowrap">
          TEAM
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">The Collective</span>
              <div className="h-px flex-1 max-w-24 bg-[#C6FF00]/30" />
            </div>
            <h2 className="font-display font-800 text-4xl lg:text-6xl text-cream leading-[1.05] tracking-tight">
              Six minds.
              <br />
              <span className="text-[#C6FF00]">One vision.</span>
            </h2>
          </div>
          <p className="max-w-xs text-white/40 font-body text-sm leading-relaxed">
            We're not an agency. We're a handpicked collective of specialists who've spent years shipping real products at scale.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div
              key={member.id}
              className="group relative bg-[#0E0E14] border border-white/5 rounded-3xl p-8 hover:border-white/15 transition-all duration-500 cursor-none"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
              onMouseEnter={() => setHovered(member.id)}
              onMouseLeave={() => setHovered(null)}
              data-hover
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at 50% 0%, ${member.color}10, transparent 70%)`,
                }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between mb-6">
                {/* Avatar */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-800 text-xl text-black"
                  style={{ background: member.color }}
                >
                  {member.avatar}
                </div>

                {/* Company badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C6FF00] animate-pulse" />
                  <span className="font-mono text-xs text-white/50">{member.company}</span>
                </div>
              </div>

              {/* Info */}
              <div className="mb-4">
                <h3 className="font-display font-800 text-xl text-cream mb-1 group-hover:text-[#C6FF00] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="font-mono text-xs text-white/40 tracking-wider uppercase">
                  {member.role}
                </p>
              </div>

              {/* Bio */}
              <p className="text-white/50 text-sm font-body leading-relaxed mb-6">
                {member.bio}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tag-pill"
                    style={{ borderColor: `${member.color}40`, color: member.color }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer row */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <span className="font-mono text-xs text-white/30">
                  {member.projects} projects
                </span>
                <div className="flex items-center gap-3">
                  <a href={member.github} className="text-white/30 hover:text-[#C6FF00] transition-colors">
                    <Github size={15} />
                  </a>
                  <a href={member.linkedin} className="text-white/30 hover:text-[#C6FF00] transition-colors">
                    <Linkedin size={15} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-16 p-8 lg:p-12 bg-[#C6FF00]/5 border border-[#C6FF00]/15 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-display font-800 text-2xl lg:text-3xl text-cream mb-2">
              Want to work with us?
            </h3>
            <p className="text-white/40 font-body text-sm">
              We take on a limited number of projects each quarter to maintain quality.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 px-8 py-4 bg-[#C6FF00] text-black font-display font-700 text-sm rounded-full hover:bg-white transition-colors duration-300 whitespace-nowrap"
          >
            Start a Conversation →
          </a>
        </div>
      </div>
    </section>
  );
}
