# Rui Simões · Portfolio

One-page portfolio: projects, skills, about me and contact. React 19 + TypeScript + Vite, with EN/PT via i18next.

- Content (projects, skills, timeline, texts in both languages): `src/data/siteContent.ts`
- Interface strings: `src/i18n.ts`
- Sections: `src/site/sections/`, styles in `src/index.css`
- Project screenshots and `Resume.pdf`: `public/`

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build
npm run deploy   # build and publish to GitHub Pages (gh-pages branch)
```

Live at https://masterblaze9.github.io/my-profile/
