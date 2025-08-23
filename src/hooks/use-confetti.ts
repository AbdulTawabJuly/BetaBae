import { useCallback } from "react"
import confetti from "canvas-confetti"

export const useConfetti = () => {
  const triggerConfetti = useCallback(() => {
    try {
      // Multiple bursts of confetti for a more celebratory effect
      const count = 200
      const defaults = {
        origin: { y: 0.7 },
        zIndex: 9999,
      }

      function fire(particleRatio: number, opts: confetti.Options) {
        try {
          confetti({
            ...defaults,
            ...opts,
            particleCount: Math.floor(count * particleRatio),
          })
        } catch (error) {
          console.warn("Confetti error:", error)
        }
      }

      // Fire multiple bursts with different properties
      fire(0.25, {
        spread: 26,
        startVelocity: 55,
      })

      fire(0.2, {
        spread: 60,
      })

      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
      })

      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2,
      })

      fire(0.1, {
        spread: 120,
        startVelocity: 45,
      })
    } catch (error) {
      console.warn("Confetti not available:", error)
    }
  }, [])

  const triggerSuccessConfetti = useCallback(() => {
    try {
      // Specific confetti for success with mystical theme colors
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: [
          "#8B5CF6", // Purple (mystic-purple)
          "#6366F1", // Indigo (mystic-indigo)
          "#10B981", // Emerald (success green)
          "#34D399", // Light emerald
          "#F59E0B", // Amber (accent)
          "#EF4444", // Red (accent)
        ],
        zIndex: 9999,
      })

      // Additional burst with different timing
      setTimeout(() => {
        try {
          confetti({
            particleCount: 80,
            spread: 50,
            origin: { y: 0.5, x: 0.3 },
            colors: [
              "#8B5CF6", // Purple
              "#6366F1", // Indigo
              "#10B981", // Emerald
            ],
            zIndex: 9999,
          })
        } catch (error) {
          console.warn("Confetti error:", error)
        }
      }, 200)

      setTimeout(() => {
        try {
          confetti({
            particleCount: 60,
            spread: 40,
            origin: { y: 0.5, x: 0.7 },
            colors: [
              "#34D399", // Light emerald
              "#F59E0B", // Amber
              "#EF4444", // Red
            ],
            zIndex: 9999,
          })
        } catch (error) {
          console.warn("Confetti error:", error)
        }
      }, 400)
    } catch (error) {
      console.warn("Confetti not available:", error)
    }
  }, [])

  return {
    triggerConfetti,
    triggerSuccessConfetti,
  }
}
