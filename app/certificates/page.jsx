import { home } from '@/utils/profile'
import { certificateData } from '@/utils/certificateData'
import Card from '../components/homepage/certificates/certificate-card'

export const metadata = {
  title: 'Certificates — Peter Adel',
  alternates: { canonical: home + '/certificates' },
}

const providers = Object.entries(
  Object.groupBy(certificateData, (c) => c.provider || c.from),
).sort(([a], [b]) => a.localeCompare(b, 'en'))
const slug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '')

export default function Certificates() {
  return (
    <section className="py-8">
      <div className="flex justify-center items-center my-5 lg:py-8">
        <span className="w-10 sm:w-24 h-[2px] bg-[#1a1443]" />
        <h1 className="bg-[#1a1443] text-white p-2 px-5 text-2xl rounded-md text-center">
          All Certificates
        </h1>
        <span className="w-10 sm:w-24 h-[2px] bg-[#1a1443]" />
      </div>
      <nav
        aria-label="Certificate providers"
        className="flex flex-wrap gap-2 justify-center mx-auto max-w-4xl"
      >
        {providers.map(([name, items]) => (
          <a
            key={name}
            className="rounded-full border border-[#353951] px-3 py-2 hover:border-pink-500 text-sm"
            href={'#' + slug(name)}
          >
            {name} <span className="text-[#16f2b3] ml-1">{items.length}</span>
          </a>
        ))}
      </nav>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 my-12">
        {providers.map(([name, items]) => (
          <section
            className={
              'scroll-mt-6 flex flex-col ' +
              (items.length > 2
                ? 'col-span-full'
                : items.length === 2
                  ? 'sm:col-span-2'
                  : '')
            }
            id={slug(name)}
            key={name}
          >
            <h2 className="flex items-center gap-4 text-xl text-[#16f2b3] mb-5">
              {name}
              <span className="h-px flex-1 bg-[#353951]" />
            </h2>
            <div
              className={
                'grid flex-1 gap-6 ' +
                (items.length > 2
                  ? 'sm:grid-cols-2 lg:grid-cols-3'
                  : items.length === 2
                    ? 'sm:grid-cols-2'
                    : '')
              }
            >
              {[...items]
                .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
                .map((cert) => (
                  <Card blog={cert} key={cert.id} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
