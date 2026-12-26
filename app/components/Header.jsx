'use client'
import { useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { base } from '@/utils/profile'
export default function Header() {
  const [open, set] = useState(false)
  const root = base + '/'
  return (
    <header
      id="top"
      onKeyDown={(e) => {
        if (e.key === 'Escape') set(false)
      }}
    >
      <div className="wrap nav">
        <a href={root} className="brand" aria-label="Peter Adel home">
          <img width="32" height="32" alt="" src={base + '/mark.svg'} />
          Peter Adel
        </a>
        <nav id="nav" aria-label="Main" className={open ? 'expanded' : ''}>
          {[
            ['projects', 'Work'],
            ['open-source', 'Open source'],
            ['about', 'About'],
          ].map(([id, t]) => (
            <a onClick={() => set(false)} href={root + '#' + id} key={id}>
              {t}
            </a>
          ))}
        </nav>
        <a
          onClick={() => set(false)}
          className="pill ink"
          href={root + '#contact'}
        >
          Let’s talk <FiArrowUpRight />
        </a>
        <button
          type="button"
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="menu"
          onClick={() => set(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}
