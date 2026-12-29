# AIS corporate website

AIS Corporate Platform – A modern corporate website with product management, investor relations, and an admin dashboard.

## Run it
Needs Node.js 20.9 or newer.

    npm install
    cp .env.example .env.local     # Windows: copy .env.example .env.local
    npm run dev                    # http://localhost:3000

Other commands: `npm run typecheck`, `npm run build`, `npm start`.

## Editing the website
Sign in at `/admin`:
- **Products:** add, edit and delete products, photos and brochures.
- **Website content:** company name, logo, browser icon, contacts, social links, map, home page, page banners,
  categories, investor text and documents, careers, privacy and terms.

Text in [square brackets] is highlighted until you replace it. Menu and footer link names, form fields,
layout and colours are set in the code.

Defaults live in `content/site.json` and `content/products.json`. Saved edits are stored in the database
and take priority over those files.

## Products and the admin dashboard
Without a database, products come from `content/products.json`.

To manage them in the browser instead:
1. Create a Postgres database (for example at neon.com) and copy its connection string.
2. Set `DATABASE_URL`, `ADMIN_PASSWORD` (12+ characters) and `SESSION_SECRET` (32+ random characters).
   Generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
3. Restart or redeploy, then open `/admin`.

Tables are created automatically and the products in the JSON file are copied in once. After that the
database is the source of truth and editing the JSON file has no effect.

Notes:
- Each save can upload up to 4 MB, so compress large photos and PDFs.
- Uploaded files are stored in the database. For a large media library, move them to object storage.
  Files stay stored after you remove them from a product.
- There is one shared password. Changing it signs everyone out. Sign-in attempts are limited per server.

## Forms
Contact, quote and investor deck forms are checked in the browser and on the server.
Set **one** delivery method in the environment:

- **Email (Resend):** `RESEND_API_KEY`, `FORM_FROM_EMAIL` (on a domain verified in Resend),
  `FORM_TO_EMAIL`, and optionally `INVESTOR_TO_EMAIL`.
- **Webhook:** `FORM_WEBHOOK_URL` receives each submission as JSON.

In development with neither set, submissions are saved to `.data/submissions.jsonl`.
In production with neither set, visitors are told the message was not sent.
Never prefix a secret with `NEXT_PUBLIC_`, and never commit `.env.local`.

Spam protection is a hidden field and a simple per-server rate limit. For heavier traffic add
your host's firewall rules or a CAPTCHA.

## Install as an app and offline use
The site is a progressive web app: visitors can add it to their home screen. Pages they have opened stay
readable offline, others show an offline page with your contacts. The admin area is never cached.

## Resend webhook (optional)
Not needed to send form emails. To log delivery problems, add a webhook in Resend pointing at
`https://your-domain/api/webhooks/resend`, choose the email events, copy its signing secret into
`RESEND_WEBHOOK_SECRET` and redeploy.

## Deploy on Vercel
1. Push the folder to a GitHub repository.
2. In Vercel choose **Add New > Project** and import it.
3. Add the environment variables, with `NEXT_PUBLIC_SITE_URL` set to your real address.
4. Deploy, add your domain, then redeploy if the site address changed.
5. Send a test through each form and confirm it arrives.
6. Submit `/sitemap.xml` in Google Search Console.

Any Node host also works: `npm ci && npm run build && npm start`.

## Launch checklist
- [ ] All placeholders replaced and draft copy confirmed
- [ ] `ALLOW_INDEXING=true` set, then redeployed, so search engines can list the site
- [ ] Illustrations replaced with licensed photos of your real products
- [ ] Privacy Policy and Terms reviewed by a lawyer
- [ ] Investor page reviewed for securities rules where you operate
- [ ] Form delivery tested on the live site
