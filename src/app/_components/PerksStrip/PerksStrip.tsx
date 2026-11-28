import { perks } from '@/data/perks';
import PerkItem from '../PerkItem/PerkItem';

export default function PerksStrip() {
  return (
    <section
      aria-label="Shopping benefits"
      className="border-y border-[#e0f3e7] bg-mint"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-5 sm:px-8 lg:grid-cols-4 lg:gap-8">
        {perks.map((perk) => (
          <PerkItem
            key={perk.title}
            icon={perk.icon}
            title={perk.title}
            text={perk.text}
          />
        ))}
      </div>
    </section>
  );
}
