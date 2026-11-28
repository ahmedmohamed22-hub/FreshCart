
import { Star } from 'lucide-react';

type TestimonialProps = {
  name: string;
  text: string;
  rating: number;
};

export default function Testimonial({ name, text, rating }: TestimonialProps) {
  return (
    <div className="mt-8 rounded-xl bg-white p-5 shadow-md">
      {/* Customer name and rating  */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-green-200" />
        <div>
          <p className="text-sm font-semibold text-gray-900">{name}</p>
          <div className="flex gap-0.5 text-yellow-400">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                size={14}
                fill={n <= rating ? 'currentColor' : 'none'}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Customer quote  */}
      <p className="mt-3 text-sm italic text-gray-600">
        &quot;{text}&quot;
      </p>
    </div>
  );
}
