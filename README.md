# knotline.io

The Knotline landing page: a static [Astro](https://astro.build) site, deployed to GitHub Pages on every push to
`main` (`.github/workflows/deploy.yml`) and served at https://knotline.io.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

- Page: `src/pages/index.astro`. Contact address: `src/site.ts`.
- Brand: mark B (`src/components/Mark.astro`), Manrope (bundled, SIL OFL), and the palette in
  `src/styles/global.css`, all taken from the product repo's `docs/RENAME.md`. Signal orange is only for the
  current-revision marker and the mark's dot.

- Pictures in `public/screens/`; take new ones when the look changes:
  - `structure-{light,dark}.webp`: the web app in demo mode (`npm run dev` in the product repo, product 100-1000,
    1480 x 800).
  - `featuremanager-{assembly,part}.webp`: the design tree in SOLIDWORKS with Knotline's status icons, real captures
    at their own size (480 px wide). Use sample files only: the page is public.

## Hosting

- Repo Settings > Pages: Source **GitHub Actions**, custom domain `knotline.io`, **Enforce HTTPS** on.
- `public/CNAME` holds the custom domain.
- DNS at NameSilo for knotline.io, one record per row (Hostname empty means the bare domain):

  | Type  | Hostname | Value                  |
  | ----- | -------- | ---------------------- |
  | A     | (empty)  | `185.199.108.153`      |
  | A     | (empty)  | `185.199.109.153`      |
  | A     | (empty)  | `185.199.110.153`      |
  | A     | (empty)  | `185.199.111.153`      |
  | AAAA  | (empty)  | `2606:50c0:8000::153`  |
  | AAAA  | (empty)  | `2606:50c0:8001::153`  |
  | AAAA  | (empty)  | `2606:50c0:8002::153`  |
  | AAAA  | (empty)  | `2606:50c0:8003::153`  |
  | CNAME | `www`    | `tallhammer.github.io` |

- knotline.net forwards to https://knotline.io with NameSilo's domain forwarding.
