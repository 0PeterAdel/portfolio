# Peter Adel

[Portfolio (recommended in Egypt)](https://0peteradel.github.io/portfolio/) · [Netlify](https://peteradel.netlify.app/) · [CV](https://drive.google.com/file/d/1XwlPNHnd5hUFAxHdXshC3UvdfrXVySQv/view?usp=sharing)

AI assistants, automation and backend engineering. The portfolio includes AirPilot, FreeMCP, AI Firewall, ShiftCore Mission Control and contributions to external open-source repositories.

## Development

Use Node 22 or 24. Run `npm ci`, then `npm run dev`. Run `npm test` for the contribution parser, offline fallback and contact validation. Run `npm run build` and `npm start` for the production server.

## Publishing

Netlify builds the main branch with Next.js. The contact route uses the existing server-only environment variables in `.env.example`. Configure Gmail or Telegram or both. The page also includes a direct email link.

Run `npm run build:pages` to produce the static site under `.pages-build/out`. Publish the **contents** of that directory, including `.nojekyll`, at the root of the gh-pages branch. Keep this export separate from the application source. This version opens a draft in the visitor’s email client. No server credentials are needed for the static build.

## Content

- Profile links and the CV live in `utils/profile.js`.
- Edit featured projects in `app/components/Projects.jsx` and repository summaries in `app/components/Contributions.jsx`.
- Netlify revalidates public merged pull requests hourly. GitHub Pages captures them at build time. Both builds use `utils/merged.json` when the GitHub search is incomplete or unavailable.
- Credentials are drawn from `utils/certificateData.js`. Screenshots come from the linked projects. The original portrait is in `public/profile.png`.

The original repository used [Developer Portfolio](https://github.com/said7388/developer-portfolio). This redesign uses Next.js, DM Sans and React Icons.
