
# 🛒 FreshCart

FreshCart is a modern e-commerce web application built with **Next.js** and **TypeScript**. Shoppers can browse products by category and brand, search the catalog, save favorites to a wishlist, manage a shopping cart, and place orders with cash on delivery or secure online payment.

🔗 **Live demo:** https://fresh-cart-eight-red.vercel.app/

## ✨ Features

- **Authentication:** sign up and sign in with email and password (NextAuth), with form validation and a live password-strength meter
- **Product catalog:** featured products with ratings, discounts, and detailed product pages
- **Categories & brands:** browse every category, its subcategories, and brand pages
- **Search:** fast client-side search without page reloads
- **Wishlist:** save products and see the count update across the app
- **Shopping cart:** add items, update quantities, remove products, or clear the cart, with a live cart badge
- **Checkout:** shipping address form with validation, plus cash on delivery or online card payment through Stripe
- **Orders:** view order history with status, items, and delivery details
- **Account security:** change password, with protected routes that redirect signed-out users to login
- **Responsive design:** desktop, tablet, and mobile layouts with a slide-in mobile menu

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui, Lucide & React Icons
- **Forms & validation:** React Hook Form, Zod
- **Auth:** NextAuth.js (credentials provider)
- **State:** React Context API (cart and wishlist)
- **Data:** REST API (Route Academy e-commerce API) via Next.js Server Actions
- **UI extras:** Swiper (hero slider), Sonner (toasts), zxcvbn (password strength)
- **Deployment:** Vercel

