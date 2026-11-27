import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { certifications, type Certification } from '../data/certifications';
import { Award, CheckCircle2, X, Eye } from 'lucide-react';
import { magicalAudio } from '../components/SoundToggle';

export default function Certifications() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const openCertificate = (cert: Certification) => {
    setSelectedCert(cert);
    magicalAudio.playPageTurn();
  };

  const closeCertificate = () => {
    setSelectedCert(null);
  };

  return (
    <section id="certifications" ref={sectionRef} className="section-container relative">
      {/* ========================================================
          ENVIRONMENT: THE ARCHIVE OF MASTERY
          Archive shelves, illuminated manuscripts, floating parchment
         ======================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Illuminated Archive Parchment */}
        {['📜', '🎖️', '⭐', '📑'].map((symbol, i) => (
          <div
            key={i}
            className="absolute text-3xl opacity-15 animate-float-slow select-none"
            style={{
              right: `${12 + i * 26}%`,
              top: `${18 + (i % 2) * 55}%`,
              animationDelay: `${i * 1.6}s`,
            }}
          >
            {symbol}
          </div>
        ))}

        {/* Ambient Gold & Royal Purple Archive Glow */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-radial from-gold/10 via-transparent to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-accent/15 via-transparent to-transparent blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionTitle
          subtitle="The Archive of Mastery"
          title="CERTIFICATIONS & DIPLOMAS"
          description="Enchanted scrolls and verified credentials preserved within the ancient archive — specialized research programs from ISRO and generative AI mastery."
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className={`group relative p-7 sm:p-8 rounded-3xl border border-gold/30 hover:border-gold transition-all duration-700 cursor-hover hover:-translate-y-2.5 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              } hover:shadow-[0_0_40px_rgba(197,166,106,0.25)]`}
              style={{
                transitionDelay: `${index * 150}ms`,
                background: 'radial-gradient(circle at top left, rgba(37, 27, 58, 0.94), rgba(16, 19, 38, 0.98))',
              }}
              onMouseEnter={() => magicalAudio.playWandChime()}
              onClick={() => openCertificate(cert)}
            >
              {/* Wax Seal Top Corner Icon */}
              <div className="absolute top-5 right-5 text-gold/30 group-hover:text-gold transition-colors">
                <Award size={32} />
              </div>

              {/* Certificate Glyph Vessel */}
              <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/35 flex items-center justify-center text-3xl mb-5 group-hover:scale-115 transition-transform shadow-[0_0_20px_rgba(197,166,106,0.3)]">
                {cert.icon}
              </div>

              {/* Issuing Organization Badge */}
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-cinzel font-semibold tracking-wider bg-gold/15 text-gold border border-gold/30 mb-3">
                {cert.issuer}
              </span>

              <h3 className="font-cinzel text-xl text-gold group-hover:text-gold-glow transition-all mb-2 font-bold">
                {cert.title}
              </h3>

              <p className="font-inter text-xs sm:text-sm text-secondary-text leading-relaxed mb-5">
                {cert.description}
              </p>

              {/* Verified badge & skills */}
              <div className="space-y-3 pt-3.5 border-t border-gold/15">
                <div className="flex items-center justify-between text-xs font-inter text-magical-glow">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-gold" />
                    <span className="font-medium">Accredited Credential</span>
                  </div>
                  {cert.issueDate && <span className="text-secondary-text font-cinzel">({cert.issueDate})</span>}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-inter bg-gold/10 border border-gold/20 text-[#F1EBDD]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-center gap-1.5 text-xs font-cinzel text-gold group-hover:text-[#F1EBDD] transition-colors">
                  <Eye size={13} />
                  <span>Inspect Parchment Record</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Ancient Parchment Preview Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300"
          onClick={closeCertificate}
        >
          <div
            className="relative max-w-xl w-full p-8 rounded-3xl border-2 border-gold/60 shadow-[0_0_60px_rgba(197,166,106,0.4)]"
            style={{
              background: 'radial-gradient(circle at center, #251B3A, #101326)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeCertificate}
              className="absolute top-4 right-4 text-gold hover:text-white transition-colors cursor-hover p-1 rounded-full border border-gold/40"
              aria-label="Close diploma"
            >
              <X size={20} />
            </button>

            {/* Antique Seal Stamp Header */}
            <div className="text-center mb-6">
              <span className="text-4xl block mb-2">{selectedCert.icon}</span>
              <span className="font-cinzel text-xs uppercase tracking-widest text-gold/80 block">
                Official Archive Certificate
              </span>
              <h3 className="font-cinzel text-2xl font-bold text-gold text-gold-glow mt-1">
                {selectedCert.title}
              </h3>
              <p className="font-inter text-sm text-magical-glow mt-1">
                Issued by {selectedCert.issuer} ({selectedCert.issueDate})
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12081f]/80 border border-gold/25 mb-6 text-xs sm:text-sm text-secondary-text leading-relaxed">
              <p className="mb-3">{selectedCert.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gold/15">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded text-[11px] font-inter bg-gold/15 text-gold border border-gold/30"
                  >
                    ✦ {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-gold/70 pt-2 border-t border-gold/20">
              <span className="font-cinzel">Verified Scholar: Chetan Kumar Verma</span>
              <button
                onClick={closeCertificate}
                className="px-4 py-1.5 rounded-xl text-xs font-cinzel font-bold text-[#101326] bg-gold hover:bg-[#d8b87a] transition-all cursor-hover"
              >
                Close Archive Scroll
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}