import { LucideIcon } from 'lucide-react';

type PerkItemProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  iconClassName?: string;
};

export default function PerkItem({
  icon: Icon,
  title,
  text,
  iconClassName = 'bg-green-100 text-green-600',
}: PerkItemProps) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full ${iconClassName}`}
      >
        <Icon size={18} />
      </span>

      <div>
        <p className="text-sm font-semibold text-gray-900">{title}</p>
        <p className="text-xs text-gray-500">{text}</p>
      </div>
    </div>
  );
}
