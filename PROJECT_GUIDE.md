# FreshCart project guide

## Project overview

FreshCart is a responsive e-commerce storefront built with Next.js App Router, React, TypeScript, Tailwind CSS 4, Lucide and React Icons. Product, category, subcategory, brand, order, address, and account data use the Route E-Commerce API (`https://ecommerce.routemisr.com/api/v1`). The interface follows the supplied desktop, tablet, and mobile references: FreshCart green actions and shopping bands, white catalog panels, violet Brands banner, compact product tiles, responsive navigation, profile panels, and navy footer. The home page keeps its original three-image slider.

## Run locally

1. Install dependencies with `npm install`.
2. Set `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, and `ROUTE_API_BASE_URL` in the private `.env` file. A safe template is provided in `.env.example`.
3. Start the development server with `npm run dev`, then open `http://localhost:3000`.

Available scripts: `npm run build`, `npm run start`, and `npm run lint`.

## Data flows

- Catalog server components call the direct typed fetch functions in `src/api/services/routemisr.service.ts`; shared product cards and collection layouts render the responses.
- NextAuth credentials sign-in calls Route auth and supplies the session used by protected account controls. Server actions read the Route token from the NextAuth session cookie through `src/utilites.ts`.
- Auth, profile, address, and password forms use React Hook Form with Zod resolvers and the shared shadcn `Field`, `Input`, and `Button` components.
- Forgot password: request a code, verify it, then set a new password on the dedicated reset route.
- `CartContext` and `WishlistContext` share client state and call the matching server actions.
- Checkout renders real cart data, creates an order, and the orders route renders the authenticated API response.
- Profile actions update account details, manage saved addresses, and change the logged-in password.
- `src/actions/auth.action.ts` groups the direct auth and password API calls: `requestPasswordReset` sends the email, `verifyPasswordResetCode` checks the code, `resetAccountPassword` submits the new password, `changeLoggedUserPassword` updates the signed-in account, and `verifyRouteToken` checks a Route token. It reads API URLs from `src/lib/api.ts` and the signed-in token via `src/utilites.ts`.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Hero slider, categories, promotions, featured products, contact/newsletter panel, benefits. |
| `/shop` | Searchable product catalog with category and brand filters. |
| `/categories`, `/categories/[categoryId]` | Category index and category collection. |
| `/categories/brands`, `/categories/brands/[brandId]` | Brand index and brand products. |
| `/subcategories`, `/subcategories/[subcategoryId]` | Subcategory index and products. |
| `/productdetails/[id]` | Product image gallery, purchase panel, and same-category items. |
| `/cart`, `/checkout/[id]` | Cart and checkout with live item totals. |
| `/allorders` | Expandable order history with actual delivery and item details. |
| `/wishlist` | Saved products and removal actions. |
| `/profile` | Account details, addresses, and security settings. |
| `/login`, `/register` | Authentication routes. |
| `/forgetpassword`, `/resetpassword` | Request/verify reset code and set a new password. |
| `/changepassword` | Signed-in password update. |
| `/api/auth/[...nextauth]` | NextAuth route handler. |

## Source file map

Each TypeScript, TSX, and CSS source file has a short purpose comment at the top (after any Next.js `use client`/`use server` directive). The entries below describe the individual modules.

In larger TSX components, JSX comments label the visible sections (for example, the home hero slider, category grid, product actions, account panels, and order summary) and explain how each section connects to its data or actions. Small one-purpose route wrappers and shadcn primitives rely on their file-level purpose comments to avoid noise.

- `src/actions/auth.action.ts` — Direct server actions for registration, password recovery/reset/change, and Route token verification; NextAuth handles sign-in.
- `src/actions/cart.action.ts` — Authenticated server actions for cart read and mutations.
- `src/actions/order.action.ts` — Checkout actions and authenticated order lookup using the user ID decoded from the Route JWT; reports API failures separately from an empty history.
- `src/lib/api.ts` — Reads `ROUTE_API_BASE_URL` and exports the shared Route API v1 and v2 URLs.
- `src/actions/profile.action.ts` — Server actions for profile updates and address create/read/delete.
- `src/actions/wishlist.action.ts` — Authenticated server actions for wishlist reads and mutations.
- `src/api/services/routemisr.service.ts` — Direct typed fetch functions for catalog data and product collections.
- `src/api/types/address.type.ts` — TypeScript shape for address.type API records.
- `src/api/types/brand.type.ts` — TypeScript shape for brand.type API records.
- `src/api/types/cart.type.ts` — TypeScript shape for cart.type API records.
- `src/api/types/category.type.ts` — TypeScript shape for category.type API records.
- `src/api/types/order.type.ts` — TypeScript shape for order.type API records.
- `src/api/types/product.type.ts` — TypeScript shape for product.type API records.
- `src/api/types/subcategory.type.ts` — TypeScript shape for subcategory.type API records.
- `src/api/types/wishlist.type.ts` — TypeScript shape for wishlist.type API records.
- `src/app/_components/AddBtn/AddBtn.tsx` — Add-to-cart control with a pending spinner, disabled duplicate submission, and cart context update.
- `src/app/_components/CollectionPage.tsx` — Shared category, brand, and subcategory collection grid.
- `src/app/_components/FeaturedProducts/FeaturedProducts.tsx` — Home product grid loaded from the catalog API.
- `src/app/_components/Features/Features.tsx` — Reusable service feature row.
- `src/app/_components/Footer/Footer.tsx` — Responsive dark footer with shop, account, support, legal, and contact links.
- `src/app/_components/HomeCategories/HomeCategories.tsx` — Home category shortcuts linked to category detail routes.
- `src/app/_components/HomePromotions/HomePromotions.tsx` — Two campaign cards between categories and products.
- `src/app/_components/Navbar/Navbar.tsx` — Responsive single-row desktop navigation and screenshot-matched mobile menu drawer.
- `src/app/_components/NewsletterPanel/NewsletterPanel.tsx` — Newsletter-style visual panel with a support contact link.
- `src/app/_components/PasswordStrength/PasswordStrength.tsx` — Password strength meter for auth forms.
- `src/app/_components/PerkItem/PerkItem.tsx` — Single benefit icon and text.
- `src/app/_components/PerksStrip/PerksStrip.tsx` — Reusable shopping-benefits row.
- `src/app/_components/ProductCard/ProductCard.tsx` — Product tile with wishlist, rotate, details, rating, price, and add-to-cart controls.
- `src/app/_components/ProductCard/WishlistToggle.tsx` — Wishlist heart button linked to shared wishlist state.
- `src/app/_components/Provider/Provider.tsx` — NextAuth session provider for client components.
- `src/app/_components/Slider/Slider.tsx` — Reusable image carousel used by the original home hero.
- `src/app/_components/SocialLogin/SocialLogin.tsx` — Social sign-in panel used by auth screens.
- `src/app/_components/Testimonial/Testimonial.tsx` — Customer quote panel used during registration.
- `src/app/_components/TopNav/TopNav.tsx` — Delivery/new-arrival utility strip with contact and account links.
- `src/app/(auth)/login/page.tsx` — Route page for `//login`.
- `src/app/(auth)/register/page.tsx` — Route page for `//register`.
- `src/app/allorders/_components/OrderCard.tsx` — Expandable order summary using actual order data.
- `src/app/allorders/_components/OrderDetails.tsx` — Order items, delivery location, and totals in expanded view.
- `src/app/allorders/page.tsx` — Route page for `/allorders`.
- `src/app/api/auth/[...nextauth]/route.ts` — NextAuth API route handler.
- `src/app/cart/_components/CartItem/CartItem.tsx` — Editable item row in the cart.
- `src/app/cart/_components/EmptyCart/EmptyCart.tsx` — Empty cart state and shop link.
- `src/app/cart/_components/OrderSummary/OrderSummary.tsx` — Cart subtotal and checkout actions.
- `src/app/cart/page.tsx` — Route page for `/cart`.
- `src/app/categories/[categoryId]/page.tsx` — Route page for `/categories/[categoryId]`.
- `src/app/categories/brands/[brandId]/page.tsx` — Route page for `/categories/brands/[brandId]`.
- `src/app/categories/brands/page.tsx` — Route page for `/categories/brands`.
- `src/app/categories/page.tsx` — Route page for `/categories`.
- `src/app/changepassword/_components/ChangePasswordForm.tsx` — Authenticated password update form.
- `src/app/changepassword/page.tsx` — Route page for `/changepassword`.
- `src/app/checkout/_components/CheckoutForm.tsx` — Shipping and payment fields for checkout.
- `src/app/checkout/_components/OrderSummaryCard.tsx` — Live cart summary shown during checkout.
- `src/app/checkout/_components/SectionCard.tsx` — Reusable checkout section wrapper.
- `src/app/checkout/[id]/page.tsx` — Route page for `/checkout/[id]`.
- `src/app/forgetpassword/_components/ForgotPasswordForm.tsx` — Email reset request and reset-code verification form using RHF, Zod, and shadcn controls.
- `src/app/forgetpassword/page.tsx` — Route page for `/forgetpassword`.
- `src/app/globals.css` — Tailwind imports, design tokens, accessibility, and carousel styles.
- `src/app/layout.tsx` — Root fonts, providers, navigation, footer, and category loading.
- `src/app/loading.tsx` — App Router loading state.
- `src/app/page.tsx` — Route page for `/`.
- `src/app/productdetails/[id]/page.tsx` — Route page for `/productdetails/[id]`.
- `src/app/productdetails/[id]/ProductGallery.tsx` — Main product image and selectable gallery thumbnails.
- `src/app/profile/page.tsx` — Route page for `/profile`.
- `src/app/profile/ProfileDashboard.tsx` — Interactive profile, address, and password forms using NextAuth, RHF, Zod, and shadcn controls.
- `src/app/resetpassword/page.tsx` — Route page for `/resetpassword`.
- `src/app/resetpassword/ResetPasswordForm.tsx` — Validated new password form using RHF, Zod, and shadcn controls.
- `src/app/shop/page.tsx` — Route page for `/shop`.
- `src/app/subcategories/[subcategoryId]/page.tsx` — Route page for `/subcategories/[subcategoryId]`.
- `src/app/subcategories/page.tsx` — Route page for `/subcategories`.
- `src/app/wishlist/_components/WishlistRemoveButton.tsx` — Control for removing a wishlist item.
- `src/app/wishlist/page.tsx` — Route page for `/wishlist`.
- `src/components/ui/button.tsx` — Reusable accessible UI primitive: button.
- `src/components/ui/field.tsx` — Reusable accessible UI primitive: field.
- `src/components/ui/input.tsx` — Reusable accessible UI primitive: input.
- `src/components/ui/label.tsx` — Reusable accessible UI primitive: label.
- `src/components/ui/separator.tsx` — Reusable accessible UI primitive: separator.
- `src/components/ui/sheet.tsx` — Reusable accessible UI primitive: sheet.
- `src/components/ui/sonner.tsx` — Reusable accessible UI primitive: sonner.
- `src/components/ui/textarea.tsx` — Reusable accessible UI primitive: textarea.
- `src/context/CartContext.tsx` — Shared cart state, count, and client mutations.
- `src/context/WishlistContext.tsx` — Shared wishlist state, saved product IDs, and client mutations.
- `src/data/badges.ts` — Static UI metadata for badges elements.
- `src/data/perks.ts` — Static UI metadata for perks elements.
- `src/lib/utils.ts` — Shared class-name and UI helpers.
- `src/next-auth/authOptions.ts` — NextAuth credentials provider and JWT/session callbacks.
- `src/proxy.ts` — Next.js proxy request behavior.
- `src/schemas/auth.schema.ts` — Zod validation rules for auth.schema forms.
- `src/schemas/account.schema.ts` — Zod schemas for profile, saved address, reset password, and recovery stages.
- `src/schemas/changePassword.schema.ts` — Zod validation rules for signed-in password changes.
- `src/schemas/checkout.schema.ts` — Zod validation rules for checkout.schema forms.
- `src/types/types/next-auth.d.ts` — NextAuth TypeScript session and token declarations.
- `src/utilites.ts` — Server helper for reading the Route auth token.

## Root, configuration, and static assets

- `package.json` — Scripts and direct dependencies (Next.js 16, React 19, Tailwind CSS 4, React Icons, Lucide, Swiper, and NextAuth).
- `package-lock.json` — Exact npm dependency versions for repeatable installs.
- `next.config.ts` — Next.js configuration.
- `eslint.config.mjs` — ESLint configuration.
- `tsconfig.json` — TypeScript settings and import aliases.
- `next-env.d.ts` — Generated Next.js type references; do not hand edit.
- `components.json` — shadcn/ui generator configuration.
- `AGENTS.md` — Repository-specific development instructions.
- `README.md` — Starter setup notes.
- `.gitignore` — Excluded files and build output.
- `.env` — Local NextAuth/environment values; keep private.
- `.env.example` — Safe environment-variable template without secrets.
- `tsconfig.tsbuildinfo` — Generated incremental TypeScript cache.
- `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg` — Starter static icons/illustrations.
- `src/app/favicon.ico` — Browser tab icon.
- `src/assets/imgs/slide.png`, `slide2.jpg`, `slide3.jpg` — Original home hero slides.
- `src/assets/imgs/login.png` — Authentication illustration.
- `src/assets/imgs/210b1ad779149b2f590099aaf974f06fd9ccfaab.png`, `5d0dfe9f3be570fcfed35772dc2ac4e1efcc488d.png`, `6bd17bb31c9d0b5cc8613ca24d7861baefd9a012.png`, `889f90b893dedde7c50e09ffbe732904417eb534.png`, `a46d3ea3546e1b83d8b4bd39a54b2d21737c9a94.png`, `a665606e851889c23e0fc5e796b85c1bbd470bc4.png`, `d618ca04e7a0230d8888ed6067fbaecf71997dd7.png`, `e18063f3aec6ff662019fb987d6290e1655d93be.png`, `e4c968a02898342a6575f68373e5a0d9388d9cb4.png`, and `f1a3cc0b0d726ba3eb2c958c8ca9982830ba0a8d.png` — Local illustration and product image assets.
- `New Text Document.txt` — Unidentified root text file; the application does not import it.

`.next/` and `node_modules/` are generated output and installed dependencies, not authored project files.

## Responsive design notes

- The desktop nav links and announcement row collapse into the compact menu/search layout on mobile.
- Product grids grow from two columns on phones to four or five columns on wide screens.
- Collection, profile, and order content stacks on narrow viewports and uses multiple columns when room allows.
- Shared palette and carousel controls live in `src/app/globals.css`; Tailwind CSS 4 is configured in that stylesheet.

## API behavior notes

- **API call style:** Keep requests explicit in the service function or server action that uses them. Build the URL from `ROUTE_API_V1` or `ROUTE_API_V2`, call `fetch` with its method, headers, and JSON body, then read the response. Use `getMyToken()` for protected calls. Avoid adding a general request framework, generic fetch wrapper, or extra abstraction layers for simple endpoints. Forms validate with React Hook Form and Zod before calling the action; actions validate again before sending data.
- Recovery sequence: `POST /auth/forgotPasswords`, `POST /auth/verifyResetCode`, then `PUT /auth/resetPassword` with `{ email, newPassword }`.
- Recovery validation: email must be valid; reset code is six digits; the new password is at least eight characters and its confirmation must match.
- Logged-in password change: `PUT /users/changeMyPassword` with `{ currentPassword, password, rePassword }`, with the Route token in request headers. The same Zod schema is used on the profile settings form and `/changepassword`.
- Profile and address forms submit to authenticated Route endpoints through server actions.
- The newsletter-style panel is a visual section with an email contact link because the storefront API does not expose newsletter subscription.

