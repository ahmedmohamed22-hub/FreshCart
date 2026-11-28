
import type { IconType } from 'react-icons';

type SectionCardProps = {
  icon: IconType;
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
};

export default function SectionCard({
  icon: Icon,
  title,
  subtitle,
  children,
  className = '',
}: SectionCardProps) {
  return (
    <section
      className={`overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_5px_18px_rgba(20,60,35,0.07)] ${className}`}
    >
      {/* Reusable heading  */}
      <div className="bg-gradient-to-r from-[#13a34a] to-[#13803d] px-5 py-3 text-white sm:px-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Icon size={15} /> {title}
        </h2>
        {subtitle && <p className="ml-6 mt-0.5 text-[11px] text-white/85">{subtitle}</p>}
      </div>
    
      {children}
    </section>
  );
}
