<div align="center">

<img src="public/images/logo.webp" alt="Om Fruits logo" width="220" />

# Om Fruits

**Fresh fruit from Vile Parle East, Mumbai. Fill a basket, tap send, and the order arrives on WhatsApp.**

No payment gateway. No database. No app to install.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google_Sheets-live_menu-34A853?logo=googlesheets&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

<img src="docs/screenshots/home.jpg" alt="Om Fruits home page with the animated fruit background" width="100%" />

</div>

---

## Contents

- [What it does](#what-it-does)
- [Screenshots](#screenshots)
- [How an order works](#how-an-order-works)
- [Features](#features)
- [Managing the shop from Google Sheets](#managing-the-shop-from-google-sheets)
- [Run it locally](#run-it-locally)
- [Deploy](#deploy)
- [Project structure](#project-structure)
- [Shop details](#shop-details)
- [Developer](#developer)

## What it does

Om Fruits is the website of a neighbourhood fruit shop. Customers browse today's fruit, add it to a basket and send the order to the shop on WhatsApp with one tap. The message is already written out with the items, the estimated total, the delivery slot and an order ID, so the customer only has to press send.

The shop updates prices and stock in a Google Sheet, and the website picks up the changes by itself. Every order is also logged to a second sheet, so the owners have a record without running a database.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/shop.jpg" alt="Shop page with fruit cards, categories and search" /></td>
    <td width="50%"><img src="docs/screenshots/basket.jpg" alt="Basket drawer with price ranges and free delivery bar" /></td>
  </tr>
  <tr>
    <td align="center"><b>Shop</b>: live prices, categories and search</td>
    <td align="center"><b>Basket</b>: estimate, free delivery progress</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/checkout.jpg" alt="Checkout form with order summary" /></td>
    <td width="50%"><img src="docs/screenshots/my-orders.jpg" alt="My orders page with reorder button" /></td>
  </tr>
  <tr>
    <td align="center"><b>Checkout</b>: address is optional</td>
    <td align="center"><b>My orders</b>: one-tap reorder</td>
  </tr>
</table>

<img src="docs/screenshots/how-it-works.jpg" alt="How ordering works section" width="100%" />

### On a phone

Most customers order from their phones, so every page is designed for small screens first.

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/phone-home.jpg" alt="Home page on a phone" /></td>
    <td width="33%"><img src="docs/screenshots/phone-shop.jpg" alt="Shop page on a phone with the basket bar" /></td>
    <td width="33%"><img src="docs/screenshots/phone-checkout.jpg" alt="Checkout on a phone with the sticky send button" /></td>
  </tr>
  <tr>
    <td align="center">Home</td>
    <td align="center">Shop with basket bar</td>
    <td align="center">Checkout with send button</td>
  </tr>
</table>

## How an order works

```mermaid
flowchart LR
    A[Customer picks fruit] --> B[Basket<br/>saved on the phone]
    B --> C[Checkout<br/>name, phone, slot]
    C --> D[WhatsApp opens<br/>order already written]
    D --> E[Shop confirms<br/>final price and time]
    C -. in the background .-> F[(Orders sheet<br/>Google Sheets)]
    C -.-> G[My orders<br/>on the phone]
    H[(Menu sheet<br/>prices and stock)] -. read on every visit .-> A
```

1. **Pick fruit.** Prices, stock and "Today's fresh" badges come straight from the menu sheet.
2. **Fill the basket.** It stays saved on the customer's phone, even after closing the page.
3. **Check out.** Name, mobile number, delivery day and time slot. The address is optional, since many regular customers prefer to send it as a voice message or a location pin.
4. **Send on WhatsApp.** WhatsApp opens with the full order and an ID like `OM-0912-K4TX`. The customer taps send.
5. **Confirmation.** The shop replies on WhatsApp with the final price and delivery time. Payment is UPI or cash on delivery.

## Features

### For customers

| | |
| --- | --- |
| 🍉 **Animated landing page** | Hand-drawn fruit floats across the "Welcome to Om Fruits" hero and follows the pointer on desktop. |
| 🛒 **Shop** | 17 fruits with real photos from the shop. Filter by Seasonal, Daily or Exotic, and search in English or Hindi (`sitaphal`, `anar`, `seb`). Sold-out fruit is marked and can't be added. |
| 💸 **Honest price ranges** | Fruit prices change with the mandi, so cards show a range such as ₹600–800. The basket shows an estimate, and the final total is confirmed on WhatsApp. |
| 🚚 **Delivery rules** | ₹200 minimum order, ₹40 delivery, free above ₹500, with a progress bar showing how much more is needed. |
| 🗓️ **Delivery slots** | Today, tomorrow, or any day in the next week. Morning, afternoon and evening slots inside shop hours. Slots close two hours before they start. |
| 📍 **Optional address** | Type it, tap **Use my location**, or skip it and send a voice message. |
| 💬 **WhatsApp hand-off** | On phones WhatsApp opens in the same tab, which works reliably inside in-app browsers. A confirmation page waits when the customer comes back. |
| 🧾 **My orders** | Past orders are saved on the device. **Reorder** puts the same basket back in one tap and skips anything now out of stock. |
| 🏪 **Visit the shop** | Address, opening hours, owners, and a button to open the shop in Google Maps. |
| 📝 **Feedback** | A Google Form link in the footer, the menu and the order confirmation. |

### For the shop

| | |
| --- | --- |
| 📊 **Live menu from Google Sheets** | Edit a price or mark a fruit out of stock in the sheet, and the website updates without a redeploy. |
| 📒 **Order log** | Every order is added to a Google Sheet with **Status** and **Paid** dropdowns, colour coding and newest orders on top. |
| 📈 **Daily summary** | A Summary tab shows today's orders and sales, new orders, deliveries left, unpaid orders and the last 7 days. |
| ⚡ **One-click actions** | An **Om Fruits** menu in the sheet marks selected orders *Out for delivery* or *Delivered + Paid*. |
| 🛡️ **Spam guards** | A hidden honeypot field, one order per minute per browser, rate limits in the sheet script, and protection against spreadsheet formula injection. |

### Under the hood

- **Fast.** Every page is pre-built as static HTML and served from a CDN. Images are served as AVIF or WebP, and fonts are trimmed. Largest Contentful Paint measured about 0.5 s in local tests.
- **Handles busy hours.** There is no server or database to overload, so hundreds of customers can browse at the same time.
- **Works offline-ish.** If the menu sheet can't be reached, the site uses the last copy saved on the phone, or a copy bundled with the site.
- **Phone-first.** Big tap targets, a sticky send button at checkout, safe-area spacing for notched phones, and no sideways scrolling down to 320 px wide screens.
- **Search-friendly.** Structured data for Google (FruitShop), a sitemap, robots.txt and a share image.
- **Private by default.** Customer details stay on their own phone and in the shop's sheet. See the [privacy page](src/app/privacy/page.tsx).

## Managing the shop from Google Sheets

### Menu sheet (prices and stock)

The menu is a normal Google Sheet published to the web as CSV. The website reads it on every visit and again every 2 minutes while the page is open. Google can take up to 5 minutes to publish an edit.

| Fruit_ID | Fruit_Name | Unit | Price_Range_INR | In_Stock | Fresh_Today | Image_Filename |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | Custard Apple (Sitaphal) | 1 kg | 300-400 | Yes | No | custard-apple.jpg |
| 13 | Nectarine | 1 kg | 1600 | Yes | No | nectarine.jpg |

- **Price_Range_INR**: a range like `600-800`, or a single price like `60`. Minimum order and free delivery use the lower number.
- **In_Stock**: `No` shows the fruit as *Out of stock*.
- **Fresh_Today**: `Yes` adds the *Today's fresh* badge and can feature the fruit on the home page.
- **Fruit_Name**: text in brackets becomes the handwritten local name, so `Custard Apple (Sitaphal)` shows as *Custard Apple* with *Sitaphal* underneath.
- **Image_Filename**: the photo's exact file name in `public/images/fruits/`, for example `guava.jpg`. To add a new photo, upload it to that folder on GitHub (**Add file → Upload files**) and type the same name here. Use letters, numbers, `-` and `_` only (no spaces), and the same capitals as the file. JPG, PNG and WebP work. Known fruits find their built-in photo even if this is empty. If the file is missing or misspelled, the fruit shows a drawing instead of a broken image.

The full current list is in [`docs/fruits-sheet.csv`](docs/fruits-sheet.csv). To load it into the sheet, use **File → Import → Upload → Replace current sheet**.
- Rows with no name or no readable price are skipped. An empty or broken sheet never empties the shop.

The CSV link lives in `catalogUrl` in [`src/config/site.ts`](src/config/site.ts).

### Orders sheet

Orders are sent to a Google Apps Script web app that writes them into the sheet. The script and the step-by-step setup are in [`google-apps-script/`](google-apps-script):

- [`Code.gs`](google-apps-script/Code.gs): the script to paste into the sheet.
- [`SETUP.md`](google-apps-script/SETUP.md): how to set it up, deploy it and use it every day.

The web app link lives in `orderSheetUrl` in `src/config/site.ts`. If the sheet is ever down, orders still go to WhatsApp as normal.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Ayushgupta0511/<repo-name>.git
cd <repo-name>
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the production site |
| `npm start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |

## Deploy

The site is built for [Vercel](https://vercel.com).

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. Next.js is detected automatically.
3. Add the environment variables below, then deploy.

| Variable | Needed | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Your domain, used for SEO links and share previews |
| `NEXT_PUBLIC_CATALOG_URL` | No | Use a different menu sheet (defaults to the one in `site.ts`) |
| `NEXT_PUBLIC_ORDER_SHEET_URL` | No | Use a different orders script (defaults to the one in `site.ts`) |

See [`.env.example`](.env.example). Turn on **Analytics** in the Vercel project to see visitor numbers.

> **Note:** Vercel's free Hobby plan is for non-commercial use. A business website should use the Pro plan.

## Project structure

```text
├── docs/screenshots/        Images used in this README
├── google-apps-script/      Orders sheet script and setup guide
├── public/images/           Logo, page images, and fruits/ with the shop's photos (WebP)
└── src/
    ├── app/                 Pages: home, shop, checkout, orders, privacy, 404, SEO files
    ├── components/          Header, footer, basket drawer, product card, shop grid
    │   ├── checkout/        Checkout form, fields, order confirmation
    │   └── home/            Hero, animated fruit field, home page sections
    ├── config/site.ts       Shop details, delivery rules, slots, sheet links
    ├── data/                Bundled copy of the menu (fallback)
    └── lib/                 Basket, orders, live menu, delivery dates, local storage
```

Most day-to-day changes need only one of these:

| Change | Where |
| --- | --- |
| Fruits, prices, stock | The menu Google Sheet |
| Address, hours, owners, contact | `src/config/site.ts` |
| Google Maps link | `mapsUrl` in `src/config/site.ts` |
| Minimum order, delivery fee, free-delivery limit | `src/config/site.ts` |
| Delivery time slots | `src/config/site.ts` |
| Fruit photos | `public/images/fruits/` (4:5 WebP, under about 150 KB) |


## Developer

Designed and built by **Ayush Gupta**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ayush_Gupta-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ayush-gupta0511/)
[![GitHub](https://img.shields.io/badge/GitHub-Ayushgupta0511-181717?logo=github&logoColor=white)](https://github.com/Ayushgupta0511)

Fruit photos are from the shop. The page header and section images come from [Unsplash](https://unsplash.com).

<div align="center">
<sub>Made with care for the customers of Om Fruits, Vile Parle East 🍃</sub>
</div>
