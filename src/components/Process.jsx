import { process } from '../data/index.js';

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-40 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] rounded-full bg-[#C6FF00]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-8 mb-16 lg:mb-24">
          <div className="col-span-12 lg:col-span-6">
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">How We Work</span>
              <div className="h-px flex-1 max-w-24 bg-[#C6FF00]/30" />
            </div>
            <h2 className="font-display font-800 text-4xl lg:text-6xl text-cream leading-[1.05] tracking-tight">
              A process
              <br />
              <span className="text-[#C6FF00]">with no surprises.</span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="text-white/40 font-body leading-relaxed text-sm">
              We follow the same rigorous engineering process we use at our day jobs. Structured, transparent, and built to produce predictable results.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="absolute top-8 left-0 right-0 h-px bg-white/5 hidden lg:block" />

          {process.map((step, i) => (
            <div key={step.step} className="relative group">
              {/* Step circle */}
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-[#0E0E14] relative z-10 group-hover:border-[#C6FF00]/50 group-hover:bg-[#C6FF00]/5 transition-all duration-500">
                  <span className="font-mono text-sm text-[#C6FF00]">{step.step}</span>
                </div>
                {/* Arrow connecting to next */}
                {i < process.length - 1 && (
                  <div className="absolute top-1/2 left-16 right-0 hidden lg:block -translate-y-1/2 overflow-hidden px-4">
                     <svg className="w-full h-2" overflow="visible">
                        <line 
                          x1="0" y1="50%" x2="100%" y2="50%" 
                          stroke="rgba(255,255,255,0.15)" 
                          strokeWidth="1" 
                          strokeDasharray="4 4"
                          className="connector-line"
                        />
                     </svg>
                  </div>
                )}
              </div>

              <h3 className="font-display font-800 text-xl text-cream mb-3 group-hover:text-[#C6FF00] transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-white/40 font-body text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-24 p-8 lg:p-16 bg-[#0E0E14] border border-white/5 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 mesh-bg opacity-50 rounded-3xl" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-center lg:text-left">
              <h3 className="font-display font-800 text-3xl lg:text-5xl text-cream mb-4">
                Ready to build something
                <span className="text-[#C6FF00]"> extraordinary?</span>
              </h3>
              <p className="text-white/40 font-body text-sm max-w-lg">
                We're selective about projects we take on. If you have a real problem and the ambition to solve it properly — let's talk.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 flex-shrink-0">
              <a
                href="#contact"
                className="px-10 py-5 bg-[#C6FF00] text-black font-display font-800 text-base rounded-full hover:bg-white transition-colors duration-300 whitespace-nowrap lime-glow"
              >
                Start Your Project
              </a>
              <span className="font-mono text-xs text-white/30">Response within 24 hours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
