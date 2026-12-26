'use client'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { base } from '@/utils/profile'

const links = [
  'About',
  'Experience',
  'Skills',
  'Education',
  'Certificates',
  'Projects',
  'Open source',
]
export default function Header() {
  const [open, set] = useState(false)
  return (
    <nav
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === 'Escape') set(false)
      }}
      className="bg-transparent"
    >
      <div className="flex items-center justify-between py-5 flex-wrap">
        <a className="text-[#16f2b3] text-3xl font-bold" href={base + '/'}>
          PETER ADEL
        </a>
        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="navbar-default"
          className="lg:hidden text-2xl p-2"
          onClick={() => set(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <ul
          className={
            (open ? 'flex' : 'hidden') +
            ' mt-4 w-full flex-col items-start lg:mt-0 lg:flex lg:w-auto lg:flex-row lg:space-x-1'
          }
          id="navbar-default"
        >
          {links.map((link) => (
            <li key={link}>
              <a
                onClick={() => set(false)}
                className="block py-2 lg:px-2 xl:px-4 text-sm text-white transition-colors duration-300 hover:text-pink-400 uppercase"
                href={
                  base +
                  '/' +
                  (link === 'Certificates'
                    ? 'certificates/'
                    : '#' + link.toLowerCase().replace(' ', '-'))
                }
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
