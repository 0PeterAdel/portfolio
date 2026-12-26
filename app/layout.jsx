import './card.css'
import './site.css'
import Footer from './components/footer'
import ScrollToTop from './components/helper/scroll-to-top'
import { base, home, mirror } from '@/utils/profile'
import Header from './components/Header'

const title = 'Peter Adel — AI Engineer & Python Developer'
const description =
  'I build AI assistants, Python APIs and workflow automation in Cairo, Egypt. Explore AirPilot, FreeMCP and my contributions to Mozilla AI and Hugging Face.'
export const metadata = {
  title,
  description,
  metadataBase: new URL(home),
  icons: { icon: base + '/favicon.ico' },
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
        <a className="sr-only focus:not-sr-only text-white" href="#main">
          Skip to content
        </a>
        <div className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <Header />
          <main id="main">{children}</main>
          <ScrollToTop />
        </div>
        <Footer />
      </body>
    </html>
  )
}
