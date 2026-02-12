"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Logo from "./Logo"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between" aria-label="메인 내비게이션">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
        >
          <Logo size="sm" />
          <span className="text-2xl font-bold text-white">몽상컴퍼니</span>
        </motion.div>
        <div className="hidden md:flex items-center gap-8">
          <a 
            href="#about" 
            className="text-white hover:text-gray-300 transition-colors"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            소개
          </a>
          <a 
            href="#creators" 
            className="text-white hover:text-gray-300 transition-colors"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById("creators")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            크리에이터
          </a>
          <a 
            href="#covers" 
            className="text-white hover:text-gray-300 transition-colors"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById("covers")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            커버곡
          </a>
          <a 
            href="#clips" 
            className="text-white hover:text-gray-300 transition-colors"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById("clips")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            클립
          </a>
        </div>
      </nav>
    </motion.header>
  )
}
