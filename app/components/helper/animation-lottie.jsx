'use client'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { base } from '@/utils/profile'
const Player = dynamic(() => import('lottie-react').then((m) => m.Lottie), {
  ssr: false,
})
export default function AnimationLottie({ animationPath }) {
  const wrapper = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '150px' },
    )
    observer.observe(wrapper.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={wrapper} aria-hidden="true" className="w-[95%] aspect-square">
      {visible && (
        <Player
          src={base + '/lottie/' + animationPath + '.json'}
          autoplay={
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches
          }
          loop
        />
      )}
    </div>
  )
}
