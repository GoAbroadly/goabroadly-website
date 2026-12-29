# GoAbroadly website

Next.js site for GoAbroadly Visa Consultancy LLP. Pages are static and fast. Enquiries go into the CRM.

## Put it live (Vercel)

1. Vercel > Add New > Project > import `GoAbroadly/goabroadly-website`. No build settings to change.
2. Add the settings from `.env.example` under Environment Variables:
   - `CRM_LEAD_URL` = `https://crm.goabroadly.in/api/index.php`
   - `CRM_LEAD_KEY` = the key Make.com already sends as `X-Lead-Key`. **Do not generate a new key in the CRM. It keeps only one, so a new key stops the Meta leads.**
   - `NEXT_PUBLIC_META_PIXEL_ID` and `NEXT_PUBLIC_GA_ID` (optional)
3. Deploy, send one test enquiry, and check it shows in CRM > Leads > New.
4. When the domain `goabroadly.in` points to this project, set `ALLOW_INDEXING=1` and deploy again. Until then Google is told to stay away.

Without the CRM key the forms do not lose anyone: the visitor gets a ready WhatsApp message instead.

## Change something

| What | Where |
|---|---|
| Phone, hours, address, flight limit, founder photo | `lib/site.ts` |
| Intake months in the forms | `lib/site.ts`, `intakes` |
| Countries and their figures | `content/countries.ts` |
| Services and visas | `content/services.ts` |
| Guides (blog) | `content/guides.ts` |
| Questions and answers | `content/faqs.ts` |
| Student reviews | `content/reviews.ts` (section appears once there is one) |
| Legal pages | `app/privacy-policy`, `terms-and-conditions`, `refund-policy`, `cookie-policy` |
| Colours and type | top of `app/globals.css` |
| Old addresses that forward | `next.config.ts` |

The office address changes by itself on 10 January 2027.

## Run it

```
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run check      # blocks placeholders and claims we cannot prove
npm run build
```
