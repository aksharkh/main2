export default function About() {
  return (
    <section id="about" className="py-24 lg:py-40 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#C6FF00]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="section-label">About Us</span>
          <div className="h-px flex-1 max-w-24 bg-[#C6FF00]/30" />
        </div>

        <div className="grid grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left: Big text */}
          <div className="col-span-12 lg:col-span-6">
            <h2 className="font-display font-800 text-4xl lg:text-6xl text-cream leading-[1.05] tracking-tight">
              Day jobs at{' '}
              <span className="text-[#C6FF00]">Big Tech.</span>
              <br />
              Freelance work that{' '}
              <span className="text-stroke" style={{ WebkitTextStroke: '1px rgba(198,255,0,0.6)', color: 'transparent' }}>
                punches above.
              </span>
            </h2>

            <div className="mt-10 space-y-4">
              {[
                "We're a collective of senior developers who work full-time at India's most prestigious tech companies.",
                "After hours, we pool our expertise to take on freelance projects — bringing FAANG-level engineering to clients who'd never normally have access to it.",
                "No juniors. No outsourcing. Every line of code is written by someone who ships production systems at scale every day.",
              ].map((para, i) => (
                <p key={i} className="text-white/50 font-body leading-relaxed text-base">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {['Google', 'Microsoft', 'Amazon', 'Razorpay', 'Flipkart', 'Infosys'].map((co) => (
                <span
                  key={co}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full font-mono text-xs text-white/60 tracking-wider"
                >
                  {co}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Visual card grid */}
          <div className="col-span-12 lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  title: "Senior Engineers Only",
                  desc: "Every member has 5+ years of production experience at tier-1 companies.",
                  icon: "⚡",
                  accent: "#C6FF00",
                },
                {
                  title: "Full-Stack Capable",
                  desc: "Between us, we cover every layer of the stack — from design to deployment.",
                  icon: "🏗",
                  accent: "#FF4D00",
                },
                {
                  title: "Transparent Process",
                  desc: "Real-time updates, open repositories, honest timelines. No black boxes.",
                  icon: "🔎",
                  accent: "#7B61FF",
                },
                {
                  title: "Post-Launch Support",
                  desc: "We don't disappear at launch. Ongoing maintenance and iteration included.",
                  icon: "🚀",
                  accent: "#00D4AA",
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="p-6 bg-[#0E0E14] border border-white/5 rounded-2xl hover:border-white/15 transition-colors duration-300 group"
                  data-hover
                >
                  <div
                    className="text-2xl mb-4 w-10 h-10 flex items-center justify-center rounded-xl text-base"
                    style={{ background: `${card.accent}15` }}
                  >
                    {card.icon}
                  </div>
                  <h3 className="font-display font-700 text-sm text-cream mb-2 group-hover:text-[#C6FF00] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-white/40 text-xs leading-relaxed font-body">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Big stats row */}
        <div className="mt-24 pt-16 border-t border-white/5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "50+", label: "Projects Delivered", sub: "across 8 countries" },
              { value: "6", label: "Expert Developers", sub: "senior-level only" },
              { value: "30+", label: "Happy Clients", sub: "98% retention rate" },
              { value: "₹0", label: "Missed Deadlines", sub: "zero, ever" },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="stat-number text-5xl lg:text-7xl text-cream group-hover:text-[#C6FF00] transition-colors duration-500">
                  {stat.value}
                </div>
                <div className="mt-3 font-display font-600 text-sm text-white/60 uppercase tracking-wider">
                  {stat.label}
                </div>
                <div className="mt-1 font-mono text-xs text-white/30">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
