"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-gray-800 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-lg font-semibold text-white mb-2">연락처</h4>
            <p className="text-gray-400">이메일: mongsangc@gmail.com</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-start md:items-end"
          >
            <h4 className="text-lg font-bold text-white mb-4">커뮤니티</h4>
            <div className="flex items-center gap-4">
              <a
                href="https://x.com/m_ong_sang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gray-800 hover:bg-gray-700 text-white transition-all text-4xl font-bold"
                aria-label="X (Twitter)"
              >
                𝕏
              </a>
              <a
                href="https://cafe.naver.com/mongsangc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gray-800 hover:bg-gray-700 transition-all overflow-hidden"
                aria-label="네이버 카페"
              >
                <Image
                  src="/naver-cafe.png"
                  alt="네이버 카페"
                  width={64}
                  height={64}
                  className="w-10 h-10 object-contain"
                />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} 몽상컴퍼니. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
