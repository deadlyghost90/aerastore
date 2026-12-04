# AeraStore

Multi-page storefront and admin interface built with plain HTML, CSS and JavaScript. No framework or build step required.

## Storefront
- `index.html` — home / featured collection
- `shop.html` — category filters, search and sorting
- `product.html` — product details and add to cart
- `cart.html` — editable cart and totals
- `checkout.html` — delivery details and payment selection
- `thank-you.html` — order confirmation

## Admin workspace
- `admin.html` — dashboard overview, live-activity visual, sales by country and recent orders
- `admin-orders.html` — order list, status filters, search and CSV export
- `admin-customers.html` — customer overview chart, stats, directory and search
- `admin-products.html` — product catalogue and search
- `admin-analytics.html` — users-per-minute bars and country sales insight
- `admin-coupons.html` — coupon list
- `admin-categories.html` — category list
- `admin-transactions.html` — transaction summary and history
- `admin-brands.html` — brand directory
- `admin-add-product.html` — add-product form
- `admin-media.html` — media library interface
- `admin-reviews.html` — product review list
- `admin-role.html` — admin roles and permissions
- `admin-control.html` — store control settings

## Shared assets
- `css/style.css` — storefront styles
- `css/admin.css` — admin layout and responsive styles
- `js/admin.js` — shared admin navigation, sample data and dashboard
- `js/admin-orders.js`, `js/admin-customers.js`, `js/admin-products.js`, `js/admin-analytics.js`, `js/admin-extra.js` — page interactions

## Design reference
The admin shell and the Order Management, Customers and Analytics screens were rebuilt against the supplied DealPort dashboard screenshots: white 230px sidebar, green active navigation, pale-green table headers, compact stat cards, customer activity chart, order table and analytics bars/country rows. The storefront files are kept separate from the admin interface.

## Run locally
Open `index.html` for the storefront or `admin.html` for the admin workspace. The project can be deployed as a static site on Vercel or GitHub Pages.

## Demo and production status
This repository is a front-end demo. Order/customer/catalogue/analytics values are sample data. CSV exports, search and filters work locally. The add-product, coupon, category, brand, media and role controls are interface demos and do not persist changes. Checkout payment choices are not connected to a real gateway. Before production, connect authenticated server-side admin access, a database, media storage, order APIs and a payment provider.