'use client'

import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa6'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setVisible(
        window.scrollY > (window.innerWidth < 768 ? window.innerHeight : 50),
      )
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  if (!visible) return null
  return (
    <button
      aria-label="Back to top"
      className="fixed bottom-4 right-3 sm:bottom-8 sm:right-6 z-[150] flex items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 p-3 sm:p-4 hover:text-xl transition-all duration-300 ease-out"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
            .matches
            ? 'instant'
            : 'smooth',
        })
      }
    >
      <FaArrowUp />
    </button>
  )
}
