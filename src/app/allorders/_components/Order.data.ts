import { Clock, Truck, Banknote, CreditCard } from "lucide-react";

export const statusStyles = {
  processing: {
    label: 'Processing',
    icon: Clock,
    className: 'bg-amber-100 text-amber-700',
  },
  'on-the-way': {
    label: 'On the way',
    icon: Truck,
    className: 'bg-sky-100 text-sky-700',
  },
};

// Look of each payment icon box
export const paymentStyles = {
  cash: { icon: Banknote, className: 'bg-gray-100 text-gray-600' },
  card: { icon: CreditCard, className: 'bg-purple-100 text-purple-600' },
};