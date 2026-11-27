import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeforcesIcon } from '../components/BrandIcons';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
  code: LeetCodeIcon,
  trophy: CodeforcesIcon,
};

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-accent/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-cinzel text-lg text-gold mb-1">THE WIZARD'S ARCHIVE</h3>
            <p className="font-cormorant text-sm text-secondary-text italic">Where Code Meets Magic</p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] || LeetCodeIcon;
              return (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center text-secondary-text hover:text-magical-glow hover:border-accent/50 transition-all cursor-hover"
                  title={link.name}>
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
          <div className="text-center md:text-right">
            <p className="font-inter text-xs text-secondary-text">
              Made with <Heart size={12} className="inline text-accent" /> by {profile.name}
            </p>
            <p className="font-inter text-[10px] text-secondary-text/50 mt-1">© {new Date().getFullYear()} All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
