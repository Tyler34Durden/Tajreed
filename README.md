# Tajreed website

Website for Abstraction | Tajreed (تجريد), an art community that brings
artists from different media together. It has a home page, exhibitions,
collaborations, a shop with checkout, and a Join form where artists apply with
a work sample.

Live site: https://tajreed.ly

## Stack

- React 18, Vite 6, Tailwind CSS 4
- shadcn/ui (Radix) components, Motion for animation
- Content from a Strapi 5 CMS: [tajreed-cms](https://github.com/Tyler34Durden/tajreed-cms)
- Docker build served by nginx

## How it works

- `src/imports/cms.ts` fetches content from Strapi and `cmsMappers.ts` turns it
  into the props each section needs.
- Every section keeps its built-in content as a fallback, so the site still
  renders if the CMS is down or a block is empty. In development the console
  names any Home Page block that is still empty.
- The shop sends orders to `POST /api/orders/checkout`. Prices are calculated
  on the server, not trusted from the browser.
- `/shop`, `/exhibitions` and `/collaborations` are client-side routes;
  `nginx.conf` falls back to `index.html` so direct loads work.

## Run locally

```bash
npm install
cp .env.example .env    # set VITE_STRAPI_URL to your CMS
npm run dev
```

`VITE_*` values are compiled into the public bundle, so never put a token in
them. The CMS's Public role grants read access instead.

## Build with Docker

```bash
docker build --build-arg VITE_STRAPI_URL=https://cms.example.com -t tajreed-web .
docker run -p 8080:80 tajreed-web
```

The design started in Figma. See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for
third-party components and photos.
