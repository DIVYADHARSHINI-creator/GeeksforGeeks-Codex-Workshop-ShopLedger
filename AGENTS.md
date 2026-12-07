# ShopLedger Project Guide

## Project overview

ShopLedger is a Node.js/Express POS, inventory, customer Khata ledger, and GST invoicing app. The browser UI is plain HTML, CSS, and JavaScript. Persistent data lives in `data/db.json`.

## Layout

- `server.js` configures Express, serves `public/`, mounts API routers, and serves printable invoice HTML.
- `routes/` contains HTTP handlers for products, orders, customers, and reports.
- `lib/` contains storage and domain logic for inventory, orders, ledger, pricing, tax, coupons, reports, dates, and invoices.
- `config.js` contains shop settings, tax slabs, coupon definitions, and defaults.
- `public/` contains the browser application and styles.
- `data/db.json` is the runtime database; writes replace the JSON file.

## Working conventions

- Keep changes small and consistent with the existing CommonJS and callback-based JavaScript style.
- Keep route handling in `routes/` and reusable business logic in `lib/`.
- Treat `data/db.json` as mutable runtime data. Do not reset or reformat it as part of ordinary code changes.
- Order line items currently use `id`, `sku`, `name`, `hsn`, `price`, and `qty`; product records use `id`, `stock`, and optionally `reserved`.
- Stock and cancellation behavior in `lib/inventory.js` and `lib/orders.js` has a field mismatch: cancellation release looks for `productId` and changes `reserved`, while order creation stores `id` and deducts physical `stock`. Review this carefully before modifying it.
- Pricing and printable invoice totals are calculated separately. Check both paths when changing tax or coupon behavior.

## Commands and verification

- `npm start` runs `node server.js`.
- `npm test` is a placeholder that exits with an error; no project test suite is configured.
- Do not run the app against real data without understanding that it writes to `data/db.json`.
