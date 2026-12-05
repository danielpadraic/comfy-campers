This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Inquiry email

Trailer inquiries and the contact form send mail with [Resend](https://resend.com).

Every message goes to `comfycampersidaho@gmail.com` and is copied to `danielpadraic@gmail.com`. The email includes the sender's name, email, phone, dates, message, and the trailer name when the form was sent from a trailer page.

Copy `.env.example` to `.env.local` and set:

- `RESEND_API_KEY` — API key from the Resend dashboard.
- `RESEND_FROM_EMAIL` — a from address on a domain verified in Resend, for example `Comfy Campers <inquiries@comfycampersidaho.com>`.

Add the same variables in the Vercel project (`danielpadraics-projects` / `comfycampers`) for Production, Preview, and Development:

```bash
vercel env add RESEND_API_KEY --scope danielpadraics-projects
vercel env add RESEND_FROM_EMAIL --scope danielpadraics-projects
```

The app reads `RESEND_API_KEY` on the server. `onboarding@resend.dev` only delivers to the Resend account owner's inbox. To reach `comfycampersidaho@gmail.com` and the CC address, verify `comfycampersidaho.com` in Resend and set `RESEND_FROM_EMAIL` to an address on that domain.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
