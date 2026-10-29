# Golden Chinar website

Next.js 15 site for goldenchinar.com.

## Run locally
```
npm install
npm run dev   # http://localhost:3000
```

## Settings (Vercel → Project → Settings → Environment Variables)
| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Emails every enquiry/quote/distributor form to you (free key from web3forms.com). Without it, forms open WhatsApp instead. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID (`G-XXXXXXX`). |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML-tag verification code. |

## Where to edit things
- Phone, WhatsApp, email, address: `src/lib/site.ts`
- Product specs, carton details, certificate PDFs: `src/lib/specs.ts` (+ PDFs in `public/docs/`) — section stays hidden until filled
- FAQ: `src/lib/faq.ts`
- Blog posts: `src/lib/posts.tsx`
