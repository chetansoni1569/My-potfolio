interface SectionTitleProps {
  subtitle: string;
  title: string;
  description?: string;
}

export default function SectionTitle({ subtitle, title, description }: SectionTitleProps) {
  return (
    <div className="text-center mb-16 md:mb-20">
      <p className="font-inter text-xs md:text-sm tracking-[0.3em] uppercase text-accent mb-4">{subtitle}</p>
      <h2 className="font-cinzel text-3xl md:text-5xl lg:text-6xl text-gold mb-4 text-gold-glow">{title}</h2>
      {description && (
        <p className="font-cormorant text-lg md:text-xl text-secondary-text max-w-2xl mx-auto italic">{description}</p>
      )}
      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold/50" />
        <div className="text-gold text-lg">✦</div>
        <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold/50" />
      </div>
    </div>
  );
}
