# Aera Storefront

Standalone multi-page storefront and admin interface built with plain HTML, CSS and JavaScript. No framework or build step required.

## Storefront pages
- `index.html` — home / featured collection
- `shop.html` — category filters, search and sorting
- `product.html?id=linen-throw` — product details and quantity selection
- `cart.html` — editable cart and totals
- `checkout.html` — contact, shipping address, delivery and payment selection
- `thank-you.html` — order confirmation

## Admin pages
- `admin.html` — store overview, revenue chart, recent activity and recent orders
- `admin-orders.html` — order list, status filters, search, CSV export and demo status updates
- `admin-customers.html` — customer overview, search and CSV export
- `admin-products.html` — storefront product catalogue and search
- `admin-analytics.html` — traffic, country sales and analytics overview

## Structure
```
index.html
shop.html
product.html
cart.html
checkout.html
thank-you.html
admin.html
admin-orders.html
admin-customers.html
admin-products.html
admin-analytics.html
css/style.css
css/admin.css
js/data.js
js/common.js
js/shop.js
js/product.js
js/cart.js
js/checkout.js
js/thank-you.js
js/admin.js
js/admin-orders.js
js/admin-customers.js
js/admin-products.js
js/admin-analytics.js
```

## Run locally
Open `index.html` for the storefront or `admin.html` for the admin workspace. The project works on static hosting such as GitHub Pages / Vercel.

## Demo behaviour and production notes
The storefront cart and latest order use browser localStorage. Checkout validates required fields and calculates standard/express delivery. Payment options are demonstration selections only; no real payment gateway or order backend is connected.

The admin interface currently uses sample order, customer, revenue and analytics data. Order status changes and CSV exports work in the browser session, but they are not persisted to a database. Connect a secure backend, authenticated admin roles and a trusted payment provider before accepting real orders or exposing admin controls publicly.

Product photography is loaded from Unsplash URLs; replace with owned assets before production.
