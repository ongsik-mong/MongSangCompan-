"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      title: "크리에이터 지원",
      description: "콘텐츠 기획부터 제작, 마케팅까지 전 과정을 지원합니다",
      icon: "🎬",
    },
    {
      title: "브랜드 협업",
      description: "다양한 브랜드와의 협업 기회를 제공합니다",
      icon: "🤝",
    },
    {
      title: "성장 지원",
      description: "데이터 분석과 전략 수립으로 지속적인 성장을 돕습니다",
      icon: "📈",
    },
  ]

  return (
    <section id="about" ref={ref} className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            가치 제안 영역
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            버츄얼 크리에이터 MCN으로 크리에이터의 성장과 콘텐츠의 가치를 함께 키워 나갑니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
