// Typing animation component for thinking effect
// Displays thinking texts with typewriter animation
// Provides realistic AI thinking simulation

"use client"

import React, { useState, useEffect } from "react"
import { THINKING_TEXT } from "@/constants/global/thinkingText"

interface TypingAnimationProps {
  texts?: string[]
  speed?: number
  delay?: number
  className?: string
}

export default function TypingAnimation({
  texts = THINKING_TEXT,
  speed = 50,
  delay = 2000,
  className = "",
}: TypingAnimationProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    if (!isTyping) return

    const currentText = texts[currentTextIndex]

    if (currentCharIndex < currentText.length) {
      const timer = setTimeout(() => {
        setCurrentCharIndex((prev) => prev + 1)
      }, speed)

      return () => clearTimeout(timer)
    } else {
      // Finished typing current text, wait then move to next
      const timer = setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % texts.length)
        setCurrentCharIndex(0)
      }, delay)

      return () => clearTimeout(timer)
    }
  }, [currentTextIndex, currentCharIndex, isTyping, texts, speed, delay])

  const currentText = texts[currentTextIndex]
  const displayedText = currentText.slice(0, currentCharIndex)

  return (
    <div className={`text-center space-y-4 ${className}`}>
      <div className="flex items-center justify-center space-x-2">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-mystic-purple rounded-full animate-pulse"></div>
          <div
            className="w-2 h-2 bg-mystic-indigo rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-2 h-2 bg-mystic-emerald rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
      </div>

      <div className="min-h-[4rem] flex items-center justify-center">
        <p className="text-muted-foreground text-3xl leading-relaxed max-w-md">
          {displayedText}
          <span className="animate-pulse">|</span>
        </p>
      </div>
    </div>
  )
}
