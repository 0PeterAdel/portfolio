import { base } from '@/utils/profile'
export default function Missing() {
  return (
    <section className="py-24 text-center">
      <h1 className="text-3xl font-bold mb-5">Page not found</h1>
      <a className="text-[#16f2b3]" href={base + '/'}>
        Back to Peter’s work
      </a>
    </section>
  )
}
