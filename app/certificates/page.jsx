import { home } from '@/utils/profile'
import { certificateData } from '@/utils/certificateData'
import Card from '../components/homepage/certificates/certificate-card'
export const metadata = {
  title: 'Certificates — Peter Adel',
  alternates: { canonical: home + '/certificates' },
}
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
        {certificateData.map((cert) => (
          <Card blog={cert} key={cert.id} />
        ))}
      </div>
    </section>
  )
}
