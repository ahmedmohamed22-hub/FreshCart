export const footerGroups = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', href: '/shop' },
      { label: 'Categories', href: '/categories' },
      { label: 'Brands', href: '/categories/brands' },
      { label: 'Electronics', href: '/shop?category=electronics' },
      { label: 'Men’s fashion', href: '/shop?category=men' },
      { label: 'Women’s fashion', href: '/shop?category=women' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'My account', href: '/profile' },
      { label: 'Order history', href: '/allorders' },
      { label: 'Wishlist', href: '/wishlist' },
      { label: 'Shopping cart', href: '/cart' },
      { label: 'Sign in', href: '/login' },
      { label: 'Create account', href: '/register' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact us', href: 'mailto:support@freshcart.com' },
      { label: 'Help center', href: 'mailto:support@freshcart.com' },
      { label: 'Shipping info', href: '/checkout' },
      { label: 'Returns & refunds', href: '/allorders' },
      { label: 'Track order', href: '/allorders' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of service', href: '/terms' },
      { label: 'Cookie policy', href: '/privacy' },
    ],
  },
];
