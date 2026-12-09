# SUQNA — سوقنا

A complete Next.js online store: catalogue, product pages, search and category filters, cart, manual-transfer checkout, and an admin area for products and orders. Arabic and English with RTL.

- **Owner:** احمد عصام محمد توفيق حسن
- **Payments:** manual transfer to 01203151804 (Vodafone Cash / InstaPay). No card processing, no gateway, no cost.
- **Data:** JSON files in `data/`. In production they are read and written through the GitHub Contents API (`GH_DATA_TOKEN`), so orders and product edits persist without a database. Locally the same files are used directly.
- **Admin:** `/[locale]/admin`, password from `ADMIN_PASSWORD` (no default: the admin stays locked until it is set).
- **Hosting:** Vercel free tier.


## Privacy

The site never stores a visitor's name, phone, address, note or transfer reference. Orders and enrolments keep only a reference, item or course, quantity, amount, status and timestamp. Visitors type their details into the form, but those stay in the browser: the page builds a WhatsApp message to the owner from them and nothing is sent to the server.
