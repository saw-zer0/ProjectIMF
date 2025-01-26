"use client";
import React, { useRef, useEffect } from "react"

const FloatingSquares = ({ width = 800, height = 600 }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    // Set canvas size
    canvas.width = width
    canvas.height = height

    // Create 5 squares with random properties
    const squares = Array.from({ length: 5 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 20 + 10,
      dx: (Math.random() - 0.5) * 2,
      dy: (Math.random() - 0.5) * 2,
      rotation: 0,
      rotationSpeed: (Math.random() - 0.5) * 0.1,
      color: `hsl(${Math.random() * 360}, 70%, 50%)`,
    }))

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      squares.forEach((square) => {
        ctx.save()
        ctx.translate(square.x + square.size / 2, square.y + square.size / 2)
        ctx.rotate(square.rotation)
        ctx.fillStyle = square.color
        ctx.fillRect(-square.size / 2, -square.size / 2, square.size, square.size)
        ctx.restore()

        // Update position
        square.x += square.dx
        square.y += square.dy

        // Bounce off walls
        if (square.x < 0 || square.x + square.size > width) square.dx *= -1
        if (square.y < 0 || square.y + square.size > height) square.dy *= -1

        // Update rotation
        square.rotation += square.rotationSpeed
      })

      requestAnimationFrame(animate)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [width, height])

  return (
  <div className="absolute top-0 right-0 left-0 fixed">
    <canvas ref={canvasRef} className="w-full h-full" style={{ maxWidth: "100%", maxHeight: "100vh" }} />
  </div>)
}

export default FloatingSquares

