// hooks/useBreakpoint.ts
import { useState, useEffect } from "react"

const useBreakpoint = () => {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return {
    isXsm: width < 500,
    isSm: width < 640,
    isMd: width >= 768,
    isLg: width >= 1024,
    isXl: width >= 1280,
  }
}

export default useBreakpoint