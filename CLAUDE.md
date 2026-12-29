# Notes for Claude

- Owner: Saurabh Dey, founder of GoAbroadly. Wants direct answers. No em dashes anywhere, code comments and site text included.
- A push to `main` goes live once Vercel is connected. Before every push: `npm run typecheck && npm run check && npm run build`.
- Never commit the CRM lead key or any `.env` file.
- Lead key: the CRM stores ONE key hash (`ga_lead_intake`) and Make.com uses it. The website must use the same key. Generating a new one in the CRM stops the Meta leads.
- Never send test enquiries to the real CRM. Point `CRM_LEAD_URL` at a small local server that answers `{"data":{}}`. The CRM answers `{"data":...}` or `{"error":...}`.
- Truth rules (`scripts/check-content.mjs` enforces some): no guarantees, no success rate, no invented reviews, partner logos, awards or student numbers. "100+ visas, 300+ students" is Saurabh's own career record and is always worded that way. GoAbroadly opened in December 2025.
- Offer: ₹0 consultancy fee and the free flight (up to ₹45,000, one way) are for UK students only. Terms are on `/free-flight` and must match the student agreement in the CRM.
- Fees, funds and visa figures carry a "checked" date (`site.factsChecked`). When one changes, check the official page, then change it everywhere (countries, guides, fees, faqs, gu) and move the date.
- Student arrival facts: Gatwick, passport and ticket on paper.
- Design: passport and boarding pass. Navy, red, mist and passport cream. Tokens at the top of `app/globals.css`. Light theme only. One red button per view, one h1 per page, no text under 13.4 px, AA contrast, no sideways scroll at 360 px.
- Country drawings: `public/countries`, 640 x 480, cream background, one ink colour. `art()` in `components/CountryGrid.tsx` picks svg or webp.
- Phones: `components/MobileBar.tsx` is the only floating element. No chat bubble, no popups.
- Reviews need the student's written consent. Photos of people too.
- `/gu` is for Gujarati parents. A native speaker should read any change.
- Restart `next start` after each build, or pages load without CSS.
