import { useRef, useEffect } from 'react'
import gsap from 'gsap'

export default function useGsap(callback, deps = []) {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      callback()
    }, ref)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}
