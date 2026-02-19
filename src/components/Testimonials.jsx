const testimonials = [
  {
    quote: "DevStudio delivered our e-commerce platform in 6 weeks, completely bug-free. Their code quality is indistinguishable from what you'd get from a top FAANG team — because it literally is.",
    author: "Vikram Anand",
    role: "CEO, StyleForge",
    avatar: "VA",
    color: "#C6FF00",
  },
  {
    quote: "We tried two other agencies before DevStudio. The difference was night and day. They asked better questions in the first meeting than others asked throughout the entire project.",
    author: "Meera Joshi",
    role: "Founder, PulseHR",
    avatar: "MJ",
    color: "#FF4D00",
  },
  {
    quote: "Our café website went from concept to live in 3 weeks. Online orders have increased 40% since launch. These developers genuinely care about the business outcome, not just the code.",
    author: "Rohit Kapoor",
    role: "Owner, Brew & Bloom",
    avatar: "RK",
    color: "#7B61FF",
  },
  {
    quote: "The React Native app they built handles 50,000 daily active users flawlessly. They architected it from day one for scale, not just MVP. Smart, seasoned engineers.",
    author: "Ananya Reddy",
    role: "CTO, CloudFit",
    avatar: "AR",
    color: "#00D4AA",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C6FF00]/2 to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <span className="section-label">Client Voices</span>
          <div className="h-px flex-1 max-w-24 bg-[#C6FF00]/30" />
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 gap-6">
          <h2 className="font-display font-800 text-4xl lg:text-6xl text-cream leading-[1.05] tracking-tight">
            Words from clients
            <br />
            <span className="text-[#C6FF00]">who trusted us.</span>
          </h2>
          <p className="text-white/40 font-body text-sm max-w-xs leading-relaxed">
            30+ projects delivered. 100% of clients would recommend us to others.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group p-8 bg-[#0E0E14] border border-white/5 rounded-3xl hover:border-white/15 transition-all duration-500 relative overflow-hidden"
              data-hover
            >
              {/* BG quote mark */}
              <div
                className="absolute top-4 right-6 font-display font-800 text-[120px] leading-none opacity-5 select-none"
                style={{ color: t.color }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, si) => (
                  <span key={si} style={{ color: t.color }} className="text-sm">★</span>
                ))}
              </div>

              <blockquote className="text-white/60 font-body text-base leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-800 text-xs text-black flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-display font-700 text-sm text-cream">{t.author}</div>
                  <div className="font-mono text-xs text-white/30">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
