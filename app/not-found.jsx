import { base } from '@/utils/profile'
export default function Missing() {
  return (
    <section className="wrap section">
      <h1>Page not found</h1>
      <a className="pill primary" href={base + '/'}>
        Back to Peter’s work
      </a>
    </section>
  )
}
