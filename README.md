# Peter Adel

[Portfolio](https://peteradel.netlify.app/) · [CV](https://drive.google.com/file/d/1XwlPNHnd5hUFAxHdXshC3UvdfrXVySQv/view?usp=sharing)

AI assistants, automation and backend engineering. The portfolio includes AirPilot, FreeMCP, AI Firewall, ShiftCore Mission Control and contributions to external open-source repositories.

## Development

Use Node 22 or 24. Run `npm ci`, then `npm run dev`. Run `npm test` for the contribution parser, offline fallback and contact validation. Run `npm run build` and `npm start` for the production server.

## Publishing

Netlify builds the main branch with Next.js. The contact route uses the existing server-only environment variables in `.env.example`. Configure Gmail or Telegram or both. The page also includes a direct email link.

## Content

- Profile links and the CV live in `utils/profile.js`.
- Edit featured projects in `utils/data/projects-data.js` and repository summaries in `app/components/Contributions.jsx`.
- Netlify revalidates public merged pull requests hourly. It uses `utils/merged.json` when the GitHub search is incomplete or unavailable.
- Credentials are drawn from `utils/certificateData.js`. The original portrait is in `public/profile.png`.

The original repository used [Developer Portfolio](https://github.com/said7388/developer-portfolio). The site uses Next.js, Inter and React Icons.
