# Aera Storefront

Standalone multi-page storefront built with plain HTML, CSS and JavaScript. No framework or build step required.

## Pages
- `index.html` — home / featured collection
- `shop.html` — category filters, search and sorting
- `product.html?id=linen-throw` — product details and quantity selection
- `cart.html` — editable cart and totals
- `checkout.html` — contact, shipping address, delivery and payment selection
- `thank-you.html` — order confirmation

## Structure
```
index.html
shop.html
product.html
cart.html
checkout.html
thank-you.html
css/style.css
js/data.js
js/common.js
js/shop.js
js/product.js
js/cart.js
js/checkout.js
js/thank-you.js
```

## Run locally
Open `index.html` in a browser, or serve the folder with any static HTTP server. Works on GitHub Pages / static hosting.

## Demo behaviour
Cart and the latest order use browser localStorage. Checkout validates required fields and calculates standard/express delivery. Payment options are demonstration selections only; no real payment gateway or order backend is connected. Connect a trusted backend and payment provider before accepting real orders.

Product photography is loaded from Unsplash URLs; replace with owned assets before production.