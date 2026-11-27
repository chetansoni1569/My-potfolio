import { useEffect, useRef, useState, type FormEvent } from 'react';
import SectionTitle from '../components/SectionTitle';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { Send, Mail, Phone, DoorOpen, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeforcesIcon } from '../components/BrandIcons';
import { magicalAudio } from '../components/SoundToggle';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
  code: LeetCodeIcon,
  trophy: CodeforcesIcon,
};

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus('error');
      return;
    }
    magicalAudio.playWandChime();
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Collaboration & Inquiry'
    )}&body=${encodeURIComponent(
      `From: ${formData.name} (${formData.email})\n\n${formData.message}`
    )}`;
    window.open(mailtoUrl);
    setFormStatus('sent');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setFormStatus('idle'), 4000);
  };

  return (
    <section id="contact" ref={sectionRef} className="section-container relative min-h-screen">
      {/* ========================================================
          ENVIRONMENT: THE FINAL PORTAL
          Glowing ancient portal, floating magical runes, purple/gold energy
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft Lavender Moonlight & Royal Purple Ambient Energy Spill */}
        <div className="absolute top-0 right-10 w-[550px] h-[550px] bg-gradient-radial from-accent/20 via-gold/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-gradient-radial from-secondary-bg/60 via-primary-bg/80 to-transparent blur-3xl pointer-events-none" />

        {/* Floating Arcane Portal Rings in Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold/10 pointer-events-none animate-spin" style={{ animationDuration: '90s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full border border-accent/15 pointer-events-none animate-spin" style={{ animationDuration: '60s', animationDirection: 'reverse' }} />

        {/* Floating Runes */}
        {['ᛗ', 'ᚱ', 'ᚲ', 'ᛃ', 'ᛏ'].map((rune, i) => (
          <div
            key={i}
            className="absolute text-2xl md:text-3xl text-gold/25 font-cinzel select-none animate-float"
            style={{
              left: `${10 + i * 20}%`,
              top: `${16 + (i % 2) * 58}%`,
              animationDelay: `${i * 1.5}s`,
            }}
          >
            {rune}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionTitle
          subtitle="The Final Portal"
          title="TRANSMIT A MESSAGE"
          description="Whether seeking a software engineering collaborator, full-stack builder, or AI innovator — send an enchanted message through the portal."
        />

        {/* The Open Gothic Portal Chamber */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mt-8">
          {/* Left Column: Portal Coordinates & Channels */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div
              className="relative p-7 sm:p-9 rounded-3xl border border-gold/30 h-full flex flex-col justify-between"
              style={{
                background: 'radial-gradient(circle at top left, rgba(37, 27, 58, 0.95), rgba(16, 19, 38, 0.98))',
                boxShadow: '0 0 60px rgba(119, 87, 168, 0.2), inset 0 0 35px rgba(197, 166, 106, 0.1)',
              }}
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold font-cinzel text-xs tracking-wider uppercase mb-5">
                  <DoorOpen size={14} />
                  <span>Portal Coordinates</span>
                </div>

                <h3 className="font-cinzel text-2xl sm:text-3xl text-gold font-bold mb-3 text-gold-glow">
                  LET US CRAFT MAGIC
                </h3>

                <p className="font-inter text-xs sm:text-sm text-secondary-text leading-relaxed mb-8">
                  I am actively open to engineering roles, hackathon ventures, open-source collaborations, and ambitious AI & web projects.
                </p>

                {/* Direct Communications Badges */}
                <div className="space-y-4 mb-8">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-gold/20 bg-[#12081f]/70 hover:border-gold/50 transition-all cursor-hover group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="font-cinzel text-[10px] text-gold/70 block uppercase tracking-wider">
                        Direct Owl Dispatch
                      </span>
                      <span className="font-inter text-xs sm:text-sm text-[#F1EBDD] font-medium group-hover:text-gold transition-colors">
                        {profile.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-accent/20 bg-[#12081f]/70 hover:border-accent/50 transition-all cursor-hover group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/35 flex items-center justify-center text-magical-glow group-hover:scale-110 transition-transform">
                      <Phone size={18} />
                    </div>
                    <div>
                      <span className="font-cinzel text-[10px] text-magical-glow/70 block uppercase tracking-wider">
                        Direct Line
                      </span>
                      <span className="font-inter text-xs sm:text-sm text-[#F1EBDD] font-medium group-hover:text-magical-glow transition-colors">
                        {profile.phone}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Verified Wizarding Social Network Emblems */}
              <div>
                <span className="font-cinzel text-xs text-gold/80 block uppercase tracking-widest mb-3">
                  Verified Relays & Profiles
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((link) => {
                    const Icon = iconMap[link.icon] || Mail;
                    return (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gold/25 hover:border-gold bg-[#12081f]/90 text-xs font-inter text-[#F1EBDD] hover:text-gold transition-all cursor-hover group"
                      >
                        <Icon size={14} className="text-gold group-hover:scale-115 transition-transform" />
                        <span>{link.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Portal Transmission Form */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div
              className="relative p-7 sm:p-10 rounded-3xl border border-gold/30 h-full"
              style={{
                background: 'radial-gradient(circle at top right, rgba(37, 27, 58, 0.95), rgba(16, 19, 38, 0.98))',
                boxShadow: '0 0 60px rgba(119, 87, 168, 0.2), inset 0 0 35px rgba(197, 166, 106, 0.1)',
              }}
            >
              <h3 className="font-cinzel text-xl sm:text-2xl text-gold font-bold mb-2">
                SEND AN ENCHANTED DISPATCH
              </h3>
              <p className="font-inter text-xs text-secondary-text mb-6">
                Fill the scroll below to instantly route your message into my mailbox.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-cinzel text-xs text-gold block mb-1.5 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Albus Dumbledore"
                      className="w-full px-4 py-3 rounded-xl bg-[#12081f]/80 border border-gold/25 focus:border-gold focus:outline-none text-[#F1EBDD] font-inter text-sm placeholder:text-secondary-text/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-cinzel text-xs text-gold block mb-1.5 uppercase tracking-wider">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. scholar@academy.edu"
                      className="w-full px-4 py-3 rounded-xl bg-[#12081f]/80 border border-gold/25 focus:border-gold focus:outline-none text-[#F1EBDD] font-inter text-sm placeholder:text-secondary-text/40 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-cinzel text-xs text-gold block mb-1.5 uppercase tracking-wider">
                    Inquiry Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Full-Stack Role / Project Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-[#12081f]/80 border border-gold/25 focus:border-gold focus:outline-none text-[#F1EBDD] font-inter text-sm placeholder:text-secondary-text/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="font-cinzel text-xs text-gold block mb-1.5 uppercase tracking-wider">
                    Your Inscribed Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Inscribe your proposition, project requirements, or greeting..."
                    className="w-full px-4 py-3 rounded-xl bg-[#12081f]/80 border border-gold/25 focus:border-gold focus:outline-none text-[#F1EBDD] font-inter text-sm placeholder:text-secondary-text/40 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-cinzel font-bold text-sm tracking-wider uppercase text-[#101326] bg-gold hover:bg-[#d8b87a] shadow-[0_0_25px_rgba(197,166,106,0.4)] transition-all flex items-center justify-center gap-2 cursor-hover"
                >
                  <Send size={15} />
                  <span>DISPATCH THROUGH PORTAL</span>
                </button>

                {formStatus === 'sent' && (
                  <div className="flex items-center gap-2 text-xs font-inter text-teal mt-2 p-2 rounded-lg bg-teal/10 border border-teal/30">
                    <CheckCircle2 size={14} />
                    <span>Portal opened! Your default mail client has prepared the dispatch.</span>
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="text-xs font-inter text-rose-400 mt-2 p-2 rounded-lg bg-rose-950/20 border border-rose-500/30">
                    Please provide your name, valid email address, and message.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}