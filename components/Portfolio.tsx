"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export default function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const portfolios = [
    {
      title: "브랜드 캠페인",
      description: "글로벌 브랜드와의 성공적인 협업 프로젝트",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    },
    {
      title: "콘텐츠 제작",
      description: "고퀄리티 콘텐츠 제작 및 배포",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
    },
    {
      title: "이벤트 기획",
      description: "대규모 온라인 이벤트 기획 및 운영",
      image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?w=600&h=400&fit=crop",
    },
  ]

  return (
    <section id="portfolio" ref={ref} className="hidden py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            포트폴리오
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            몽상컴퍼니가 만들어온 다양한 프로젝트와 성과를 확인하세요
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolios.map((portfolio, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-800 border border-gray-700 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={portfolio.image}
                  alt={portfolio.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{portfolio.title}</h3>
                <p className="text-gray-400">{portfolio.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
