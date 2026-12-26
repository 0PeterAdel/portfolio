import { FiArrowUpRight, FiArrowLeft } from 'react-icons/fi'
import { base, home } from '@/utils/profile'
import { certificateData } from '@/utils/certificateData'
export const metadata = {
  title: 'Credentials — Peter Adel',
  alternates: { canonical: home + '/certificates' },
}
export default function Certificates() {
  return (
    <section className="wrap section credentials">
      <a className="link" href={base + '/#about'}>
        <FiArrowLeft /> Back to portfolio
      </a>
      <h1>
        Credentials<span>.</span>
      </h1>
      <p className="intro">
        Selected training in software development, automation and data analysis.
      </p>
      {[4, 2, 16, 3, 1, 6, 8]
        .map((id) => certificateData.find((c) => c.id === id))
        .map((c) => (
          <a
            key={c.id}
            className="certificate"
            target="_blank"
            rel="noreferrer"
            href={c.id === 1 ? base + c.cover_image : c.link}
          >
            <img loading="lazy" src={base + c.cover_image} alt="" />
            <span>
              <strong>{c.name}</strong>
              {c.from} · {c.date}
            </span>
            <FiArrowUpRight />
          </a>
        ))}
    </section>
  )
}
