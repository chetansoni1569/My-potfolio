import { type ReactNode } from 'react';

interface MagicalButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'gold';
  className?: string;
  download?: string;
  target?: string;
}

export default function MagicalButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  download,
  target,
}: MagicalButtonProps) {
  const base =
    'relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-inter text-sm font-medium tracking-wide transition-all duration-300 cursor-hover overflow-hidden group';

  const variants = {
    primary:
      'bg-accent/20 border border-accent/40 text-magical-glow hover:bg-accent/30 hover:border-accent/60 hover:shadow-[0_0_30px_rgba(128,84,214,0.3)]',
    secondary:
      'bg-transparent border border-gold/30 text-gold hover:border-gold/60 hover:shadow-[0_0_30px_rgba(198,166,106,0.2)]',
    gold: 'bg-gold/10 border border-gold/40 text-gold hover:bg-gold/20 hover:border-gold/60 hover:shadow-[0_0_30px_rgba(198,166,106,0.3)]',
  };

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        download={download}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
}
