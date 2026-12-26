import { base } from '@/utils/profile'
export default function CertificateCard({ blog }) {
  const image = base + blog.cover_image
  return (
    <a
      className="certificate block border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group"
      target="_blank"
      rel="noreferrer"
      href={blog.link || image}
    >
      <div className="h-44 lg:h-52 w-full overflow-hidden rounded-t-lg">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-full w-full object-contain bg-white group-hover:scale-105 transition-all duration-300"
        />
      </div>
      <div className="p-3 flex flex-col">
        <p className="text-[#16f2b3] text-sm">{blog.date}</p>
        <p className="my-2 lg:my-3 text-lg text-white sm:text-xl font-medium group-hover:text-violet-300">
          {blog.name}
        </p>
        <p className="mb-2 text-sm text-[#16f2b3]">{blog.from}</p>
      </div>
    </a>
  )
}
