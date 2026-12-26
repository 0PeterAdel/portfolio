import './site.css'
import { base, home, github, linkedin, mirror } from '@/utils/profile'
import Header from './components/Header'

const title = 'Peter Adel — AI Engineer & Python Developer'
const description =
  'I build AI assistants, Python APIs and workflow automation in Cairo, Egypt. Explore AirPilot, FreeMCP and my contributions to Mozilla AI and Hugging Face.'
export const metadata = {
  title,
  description,
  metadataBase: new URL(home),
  icons: { icon: base + '/mark.svg' },
  openGraph: {
    title,
    description,
    type: 'website',
    images: [(base ? mirror : home + '/') + 'work/social.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [(base ? mirror : home + '/') + 'work/social.jpg'],
  },
}
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="wrap">
          <span>© {new Date().getFullYear()} Peter Adel</span>
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href="#top">Back to top ↑</a>
        </footer>
      </body>
    </html>
  )
}
