'use client'

import { useEffect, useRef } from 'react'

export default function SquigglyBackground() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animationFrameId

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        const drawSquiggles = (timestamp) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            const numSquiggles = 15
            const amplitude = 20
            const frequency = 0.02

            for (let i = 0; i < numSquiggles; i++) {
                ctx.beginPath()
                ctx.moveTo(0, (canvas.height / numSquiggles) * i)

                for (let x = 0; x < canvas.width; x += 10) {
                    const y = Math.sin((x + timestamp / 100) * frequency) * amplitude + (canvas.height / numSquiggles) * i
                    ctx.lineTo(x, y)
                }

                ctx.strokeStyle = `rgba(248, 117, 170, ${0.1 + (i / numSquiggles) * 0.1})`
                ctx.lineWidth = 2
                ctx.stroke()
            }

            animationFrameId = requestAnimationFrame(drawSquiggles)
        }

        resizeCanvas()
        window.addEventListener('resize', resizeCanvas)
        drawSquiggles(0)

        return () => {
            window.removeEventListener('resize', resizeCanvas)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
        />
    )
}

