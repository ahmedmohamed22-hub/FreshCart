import { LucideIcon } from 'lucide-react';

type FeatureItemProps = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export default function Features({
  icon: Icon,
  title,
  text,
}: FeatureItemProps) {
  return (
    <li className="flex items-start gap-4">
      {/* The passed icon  */}
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
        <Icon size={18} />
      </span>
      {/* Feature title */}
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">{text}</p>
      </div>
    </li>
  );
}
