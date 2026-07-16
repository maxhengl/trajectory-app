# trajectory-app

The framework skeleton behind **Trajectory** — a Next.js 16 App Router application with internationalized routing, extracted down to the reusable architecture. The product itself (funnel, content, and business logic) lives in a private repo; this is the scaffolding it's built on.

## What's here

- **Next.js 16 App Router** with a `[locale]` segment — every page is locale-aware and statically parameterized (`generateStaticParams`).
- **[next-intl](https://next-intl.dev) i18n** wired end to end: `i18n/routing.ts` (locales), `i18n/request.ts` (per-request messages), `i18n/navigation.ts` (locale-aware `Link`/`useRouter`), and `proxy.ts` for locale negotiation + prefix routing at the edge.
- **Tailwind v4** via `@tailwindcss/postcss`, with design tokens as CSS variables in `app/globals.css` and a display/UI font split (Bricolage Grotesque for headlines, Geist for UI).
- **TypeScript strict**, ESLint (`eslint-config-next`).

English and German are configured out of the box; adding a locale is one line in `i18n/routing.ts` plus a `messages/<locale>.json`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /en
npm run build
```

## Structure

```
app/[locale]/layout.tsx   root shell — fonts, <html lang>, NextIntlClientProvider
app/[locale]/page.tsx     landing page
app/globals.css           Tailwind v4 + design tokens
i18n/                     routing, request config, navigation helpers
messages/                 en.json, de.json
proxy.ts                  locale-negotiation middleware
```

## License

MIT — see [LICENSE](LICENSE).
