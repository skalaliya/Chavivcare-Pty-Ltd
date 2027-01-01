# ChavivCare website

Marketing website for Chavivcare Pty Ltd. Built with React, TypeScript, Vite and Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type check
npm run build    # output in dist/
```

## Where to edit

- Business details, directors and feature switches: `src/config/siteConfig.ts`
- Services and FAQ text: `src/content/siteContent.ts`
- Contact form delivery: `src/utils/contactSubmit.ts`

## Before launch

- Remove the `X-Robots-Tag` header from `vercel.json`. It keeps the draft out of search engines.
- Connect the contact form, then set `contactFormConnected` to `true`.
- Add the business email, office days and director roles.
- Have the Privacy and Feedback pages reviewed, then remove their draft notes.
- Add an absolute `og:image` URL (`/og-image.png`) once the domain is known.
- Keep `registrationStatus` as `pending` and `showSIL` as `false` until NDIS registration is approved.
