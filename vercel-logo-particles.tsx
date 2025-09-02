"use client"

import { useRef, useEffect, useState } from "react"

export default function Component() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const backgroundCanvasRef = useRef<HTMLCanvasElement>(null)
  const mousePositionRef = useRef({ x: 0, y: 0 })
  const isTouchingRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)

  const textContent = [
    "Welcome to OBSIDIAN.LOL - The Best free mod Menu.",
    "Stay completely undetected! Our advanced stealth technology bypasses all detection systems, keeping your account safe while you enjoy enhanced gameplay.",
    "Built with an intuitive interface. Easy-to-use controls, smooth performance, and features designed perfectly for your gaming experience.",
  ]

  const videoData = [
    {
      thumbnail: "https://img.youtube.com/vi/zTMuuRSHoeo/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=zTMuuRSHoeo",
    },
    {
      thumbnail: "https://img.youtube.com/vi/wP_22qu6obw/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=wP_22qu6obw",
    },
    {
      thumbnail: "https://img.youtube.com/vi/tYjFs1f249Y/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=tYjFs1f249Y",
    },
    {
      thumbnail: "https://img.youtube.com/vi/v5NkceCMIg4/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=v5NkceCMIg4",
    },
    {
      thumbnail: "https://img.youtube.com/vi/MUEzAB4RO1s/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=MUEzAB4RO1s",
    },
    {
      thumbnail: "https://img.youtube.com/vi/YEkcZhLJQdY/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=YEkcZhLJQdY",
    },
    {
      thumbnail: "https://img.youtube.com/vi/8ciZ2y5U8VE/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=8ciZ2y5U8VE",
    },
    {
      thumbnail: "https://img.youtube.com/vi/M7sDq5qgauk/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=M7sDq5qgauk",
    },
    {
      thumbnail: "https://img.youtube.com/vi/7v0TcZG09vc/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=7v0TcZG09vc",
    },
    {
      thumbnail: "https://img.youtube.com/vi/E4DfVeRiMgw/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=E4DfVeRiMgw",
    },
  ]

  const handleVideoClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handlePrevious = () => {
    setCurrentTextIndex((prev) => (prev === 0 ? textContent.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentTextIndex((prev) => (prev === textContent.length - 1 ? 0 : prev + 1))
  }

  useEffect(() => {
    const backgroundCanvas = backgroundCanvasRef.current
    if (!backgroundCanvas) return

    const bgCtx = backgroundCanvas.getContext("2d")
    if (!bgCtx) return

    const updateBackgroundSize = () => {
      backgroundCanvas.width = window.innerWidth
      backgroundCanvas.height = window.innerHeight
    }

    updateBackgroundSize()

    const characters = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン"
    const fontSize = 14
    const columns = Math.floor(backgroundCanvas.width / fontSize)
    const drops: number[] = []

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * backgroundCanvas.height
    }

    let backgroundAnimationId: number

    function drawMatrix() {
      if (!bgCtx || !backgroundCanvas) return

      bgCtx.fillStyle = "rgba(0, 0, 0, 0.01)"
      bgCtx.fillRect(0, 0, backgroundCanvas.width, backgroundCanvas.height)

      bgCtx.fillStyle = "rgba(255, 255, 255, 0.8)"
      bgCtx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)]
        bgCtx.fillText(text, i * fontSize, drops[i])

        if (drops[i] > backgroundCanvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i] += fontSize
      }

      backgroundAnimationId = requestAnimationFrame(drawMatrix)
    }

    drawMatrix()

    const handleBackgroundResize = () => {
      updateBackgroundSize()
      const newColumns = Math.floor(backgroundCanvas.width / fontSize)
      drops.length = newColumns
      for (let i = 0; i < newColumns; i++) {
        if (drops[i] === undefined) {
          drops[i] = Math.random() * backgroundCanvas.height
        }
      }
    }

    window.addEventListener("resize", handleBackgroundResize)

    return () => {
      window.removeEventListener("resize", handleBackgroundResize)
      cancelAnimationFrame(backgroundAnimationId)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      setIsMobile(window.innerWidth < 768)
    }

    updateCanvasSize()

    let particles: {
      x: number
      y: number
      baseX: number
      baseY: number
      size: number
      life: number
    }[] = []

    let textImageData: ImageData | null = null

    function createTextImage() {
      if (!ctx || !canvas) return 0

      ctx.fillStyle = "white"
      ctx.save()

      const fontSize = isMobile ? 64 : 128
      ctx.font = `bold ${fontSize}px monospace`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      const text = "OBSIDIAN.LOL"
      const x = canvas.width / 2
      const y = canvas.height / 2

      ctx.fillText(text, x, y)
      ctx.restore()

      textImageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      return 1
    }

    function createParticle() {
      if (!ctx || !canvas || !textImageData) return null

      const data = textImageData.data

      for (let attempt = 0; attempt < 100; attempt++) {
        const x = Math.floor(Math.random() * canvas.width)
        const y = Math.floor(Math.random() * canvas.height)

        if (data[(y * canvas.width + x) * 4 + 3] > 128) {
          return {
            x: x,
            y: y,
            baseX: x,
            baseY: y,
            size: Math.random() * 1 + 0.5,
            life: Math.random() * 100 + 50,
          }
        }
      }

      return null
    }

    function createInitialParticles() {
      const baseParticleCount = 7000
      const particleCount = Math.floor(baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)))
      for (let i = 0; i < particleCount; i++) {
        const particle = createParticle()
        if (particle) particles.push(particle)
      }
    }

    let animationFrameId: number

    function animate() {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "black"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const { x: mouseX, y: mouseY } = mousePositionRef.current
      const maxDistance = 240

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const dx = mouseX - p.x
        const dy = mouseY - p.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < maxDistance && (isTouchingRef.current || !("ontouchstart" in window))) {
          const force = (maxDistance - distance) / maxDistance
          const angle = Math.atan2(dy, dx)
          const moveX = Math.cos(angle) * force * 60
          const moveY = Math.sin(angle) * force * 60
          p.x = p.baseX - moveX
          p.y = p.baseY - moveY
        } else {
          p.x += (p.baseX - p.x) * 0.1
          p.y += (p.baseY - p.y) * 0.1
        }

        ctx.fillStyle = "white"
        ctx.fillRect(p.x, p.y, p.size, p.size)

        p.life--
        if (p.life <= 0) {
          const newParticle = createParticle()
          if (newParticle) {
            particles[i] = newParticle
          } else {
            particles.splice(i, 1)
            i--
          }
        }
      }

      const baseParticleCount = 7000
      const targetParticleCount = Math.floor(
        baseParticleCount * Math.sqrt((canvas.width * canvas.height) / (1920 * 1080)),
      )
      while (particles.length < targetParticleCount) {
        const newParticle = createParticle()
        if (newParticle) particles.push(newParticle)
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    createTextImage()
    createInitialParticles()
    animate()

    const handleResize = () => {
      updateCanvasSize()
      createTextImage()
      particles = []
      createInitialParticles()
    }

    const handleMove = (x: number, y: number) => {
      mousePositionRef.current = { x, y }
    }

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY)
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        e.preventDefault()
        handleMove(e.touches[0].clientX, e.touches[0].clientY)
      }
    }

    const handleTouchStart = () => {
      isTouchingRef.current = true
    }

    const handleTouchEnd = () => {
      isTouchingRef.current = false
      mousePositionRef.current = { x: 0, y: 0 }
    }

    const handleMouseLeave = () => {
      if (!("ontouchstart" in window)) {
        mousePositionRef.current = { x: 0, y: 0 }
      }
    }

    window.addEventListener("resize", handleResize)
    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false })
    canvas.addEventListener("mouseleave", handleMouseLeave)
    canvas.addEventListener("touchstart", handleTouchStart)
    canvas.addEventListener("touchend", handleTouchEnd)

    return () => {
      window.removeEventListener("resize", handleResize)
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("touchmove", handleTouchMove)
      canvas.removeEventListener("mouseleave", handleMouseLeave)
      canvas.removeEventListener("touchstart", handleTouchStart)
      canvas.removeEventListener("touchend", handleTouchEnd)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isMobile])

  return (
    <div className="relative w-full h-dvh flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Left sliding gallery */}
      <div className="absolute left-4 top-0 w-56 h-full overflow-hidden z-20">
        <div className="animate-slide-down-faster">
          <div className="flex flex-col">
            {videoData.map((video, imgIndex) => (
              <div
                key={`left-${imgIndex}`}
                className="relative mb-6 transform hover:scale-105 transition-all duration-300 cursor-pointer"
                onClick={() => handleVideoClick(video.url)}
              >
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={`Obsidian gameplay ${imgIndex + 1}`}
                  className="w-52 h-32 object-cover rounded-lg border border-white/20 shadow-lg"
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).src = "/futuristic-gaming-interface.png"
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-red-600 rounded-full p-3 shadow-lg">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right sliding gallery */}
      <div className="absolute right-4 top-0 w-56 h-full overflow-hidden z-20">
        <div className="animate-slide-up-faster">
          <div className="flex flex-col">
            {videoData
              .slice()
              .reverse()
              .map((video, imgIndex) => (
                <div
                  key={`right-${imgIndex}`}
                  className="relative mb-6 transform hover:scale-105 transition-all duration-300 cursor-pointer"
                  onClick={() => handleVideoClick(video.url)}
                >
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={`Obsidian gameplay ${imgIndex + 1}`}
                    className="w-52 h-32 object-cover rounded-lg border border-white/20 shadow-lg"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src = "/futuristic-gaming-interface.png"
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-red-600 rounded-full p-3 shadow-lg">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Background Matrix effect */}
      <canvas
        ref={backgroundCanvasRef}
        className="w-full h-full absolute top-0 left-0 pointer-events-none z-1"
        aria-hidden="true"
      />

      {/* Main particle canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute top-0 left-0 touch-none z-5"
        aria-label="Interactive particle effect with OBSIDIAN.LOL text"
      />

      {/* Navigation and content section */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-16 z-10 flex flex-col items-center space-y-6">
        {/* Navigation arrows */}
        <div className="flex items-center space-x-8">
          <button
            onClick={handlePrevious}
            className="bg-white/10 hover:bg-white/20 border border-white/30 rounded-full p-3 transition-all duration-300 hover:scale-110"
            aria-label="Previous text"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="bg-white/10 hover:bg-white/20 border border-white/30 rounded-full p-3 transition-all duration-300 hover:scale-110"
            aria-label="Next text"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Text content box */}
        <div className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-lg p-6 max-w-md mx-4 text-center">
          <p className="text-white font-mono text-sm md:text-base leading-relaxed">{textContent[currentTextIndex]}</p>

          {/* Text indicator dots */}
          <div className="flex justify-center space-x-2 mt-4">
            {textContent.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentTextIndex ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Discord link */}
      <div className="absolute bottom-[100px] text-center z-10">
        <p className="font-mono text-white text-xs sm:text-base md:text-sm mb-3">Join now to download</p>
        <a
          href="https://discord.gg/58d3yCRKUY"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block hover:scale-110 transition-transform duration-300"
          aria-label="Join Discord server"
        >
          <svg
            className="w-8 h-8 text-white hover:text-gray-300 transition-colors duration-300"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.077.077 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
          </svg>
        </a>
      </div>

      <style jsx>{`
        @keyframes slide-down-faster {
          0% { transform: translateY(-120%); }
          100% { transform: translateY(calc(100vh + 120%)); }
        }
        
        @keyframes slide-up-faster {
          0% { transform: translateY(calc(100vh + 120%)); }
          100% { transform: translateY(-120%); }
        }
        
        .animate-slide-down-faster {
          animation: slide-down-faster 60s linear infinite;
        }
        
        .animate-slide-up-faster {
          animation: slide-up-faster 70s linear infinite;
        }
      `}</style>
    </div>
  )
}
