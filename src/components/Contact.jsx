import { useState } from 'react';
import { Mail, MessageSquare, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    budget: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-40 bg-[#0A0A10] relative overflow-hidden">
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#C6FF00]/4 blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="mb-16 lg:mb-24">
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">Get In Touch</span>
            <div className="h-px flex-1 max-w-24 bg-[#C6FF00]/30" />
          </div>
          <h2 className="font-display font-800 text-5xl lg:text-8xl text-cream leading-[0.95] tracking-tight">
            Let's Build
            <br />
            <span className="text-[#C6FF00]">Together.</span>
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-12">
          {/* Left info */}
          <div className="col-span-12 lg:col-span-4 space-y-10">
            <div>
              <p className="text-white/50 font-body leading-relaxed text-base mb-8">
                Tell us about your project. We'll respond within 24 hours with an honest assessment and next steps.
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'hello@devstudio.in',
                  href: 'mailto:hello@devstudio.in',
                },
                {
                  icon: MessageSquare,
                  label: 'WhatsApp',
                  value: '+91 98765 43210',
                  href: '#',
                },
                {
                  icon: MapPin,
                  label: 'Based in',
                  value: 'Bangalore, India',
                  href: '#',
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                  data-hover
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C6FF00]/10 transition-colors">
                    <item.icon size={16} className="text-white/40 group-hover:text-[#C6FF00] transition-colors" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-white/30 uppercase tracking-wider mb-1">{item.label}</div>
                    <div className="font-body text-sm text-cream group-hover:text-[#C6FF00] transition-colors">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="p-5 bg-[#C6FF00]/5 border border-[#C6FF00]/15 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#C6FF00] animate-pulse" />
                <span className="font-mono text-xs text-[#C6FF00] tracking-wider uppercase">Currently Available</span>
              </div>
              <p className="text-white/40 text-xs font-body leading-relaxed">
                We have bandwidth for 2–3 new projects this quarter. Book early to secure your spot.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="col-span-12 lg:col-span-8">
            {sent ? (
              <div className="h-full flex items-center justify-center text-center p-16 bg-[#0E0E14] border border-[#C6FF00]/20 rounded-3xl">
                <div>
                  <div className="text-6xl mb-6">🎉</div>
                  <h3 className="font-display font-800 text-3xl text-[#C6FF00] mb-4">Message Sent!</h3>
                  <p className="text-white/50 font-body">We'll be in touch within 24 hours. Watch your inbox.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#0E0E14] border border-white/5 rounded-3xl p-8 lg:p-10 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <label className="font-mono text-xs text-white/30 uppercase tracking-wider block mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-cream font-body text-sm placeholder-white/20 focus:outline-none focus:border-[#C6FF00]/50 focus:bg-white/8 transition-all"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-white/30 uppercase tracking-wider block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-cream font-body text-sm placeholder-white/20 focus:outline-none focus:border-[#C6FF00]/50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xs text-white/30 uppercase tracking-wider block mb-2">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-cream font-body text-sm focus:outline-none focus:border-[#C6FF00]/50 transition-all appearance-none cursor-pointer"
                    style={{ backgroundColor: '#0E0E14' }}
                  >
                    <option value="" className="bg-[#0E0E14]">Select budget range...</option>
                    <option value="under-50k" className="bg-[#0E0E14]">Under ₹50,000</option>
                    <option value="50-150k" className="bg-[#0E0E14]">₹50,000 – ₹1,50,000</option>
                    <option value="150-500k" className="bg-[#0E0E14]">₹1,50,000 – ₹5,00,000</option>
                    <option value="500k-plus" className="bg-[#0E0E14]">₹5,00,000+</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-xs text-white/30 uppercase tracking-wider block mb-2">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="What are you building? What problem does it solve? What's your timeline?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-cream font-body text-sm placeholder-white/20 focus:outline-none focus:border-[#C6FF00]/50 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 py-4 bg-[#C6FF00] text-black font-display font-800 text-sm rounded-xl hover:bg-white transition-colors duration-300 group"
                >
                  Send Message
                  <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>

                <p className="text-white/20 font-mono text-xs text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
