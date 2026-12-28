# AIS corporate website

AIS Corporate Platform – A modern corporate website with product management, investor relations, and an admin dashboard.

**Logo:** put the official logo in `public/images/`, set `logo` in `src/config/site.ts`, and save a square version as `src/app/icon.png` for the browser tab.

Next.js (App Router), TypeScript, Tailwind CSS, React, Lucide icons.

## Run it
Needs Node.js 20.9 or newer.

    npm install
    cp .env.example .env.local     # Windows: copy .env.example .env.local
    npm run dev                    # http://localhost:3000

Other commands: `npm run typecheck`, `npm run build`, `npm start`.

## Fill in your details
Text in [square brackets] is highlighted on the site until you replace it.

| What | Where |
| --- | --- |
| Name, logo, contacts, social links, map, statistics | `src/config/site.ts` |
| Investor documents | `investorResources` in `src/config/site.ts` |
| Products and categories | `content/products.json`, `content/categories.json` |
| Images | `public/images/` |
| Home page wording (mission, vision, values, impact) | `src/app/(site)/page.tsx` |
| Investor wording | `src/app/(site)/investors/page.tsx` |
| Careers, Privacy, Terms | `src/app/(site)/careers`, `privacy`, `terms` |
| Colours and fonts | top of `src/app/globals.css` |
| Browser tab icon | add `src/app/icon.png` |

Search the project for `[` text before launch. The descriptive wording about the company, its
values, business model and product features is draft copy: confirm each statement is true.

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
- Categories are still edited in `content/categories.json`.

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
