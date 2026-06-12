import { Link } from 'react-router-dom';

export const Logo = ({ variant = 'light' }) => {
  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-white' : 'text-primary';
  const subColor = isDark ? 'text-white/60' : 'text-muted-foreground';

  return (
    <Link to="/" className="flex items-center gap-3 group">
      <div className="relative">
        <div className="w-10 h-10 bg-primary flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-navy" />
          <div className="absolute inset-[3px] border border-accent/70" />
          <span className="relative font-serif font-semibold text-accent text-lg leading-none">D</span>
        </div>
        <div className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent" />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`text-[15px] font-semibold tracking-tight ${textColor}`}>
          Diarch Group
        </span>
        <span className={`text-[10px] font-medium tracking-[0.18em] uppercase mt-1 ${subColor}`}>
          Government Contracts
        </span>
      </div>
    </Link>
  );
};
