import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";

export const supportDetails = [
  {
    title: 'Phone',
    description: 'Mon–Fri from 8am to 6pm',
    value: '+1 (800) 123-4567',
    icon: FiPhone,
  },
  {
    title: 'Email',
    description: "We'll respond within 24 hours",
    value: 'support@freshcart.com',
    icon: FiMail,
  },
  {
    title: 'Office',
    description: '123 Commerce Street\nNew York, NY 10001\nUnited States',
    icon: FiMapPin,
  },
  {
    title: 'Business Hours',
    description:
      'Monday – Friday: 8am – 6pm\nSaturday: 9am – 4pm\nSunday: Closed',
    icon: FiClock,
  },
];

export const socialIcons = [
  { label: 'Facebook', icon: FaFacebookF },
  { label: 'Twitter', icon: FaTwitter },
  { label: 'Instagram', icon: FaInstagram },
  { label: 'LinkedIn', icon: FaLinkedinIn },
];
