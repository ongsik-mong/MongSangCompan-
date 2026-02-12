"use client"

import { motion } from "framer-motion"

/** 새 소식/이벤트 배너. 비활성화하려면 message를 빈 문자열로 두거나 컴포넌트를 제거하세요. */
interface AnnouncementProps {
  message: string
  href?: string
  linkLabel?: string
}

export default function Announcement({ message, href, linkLabel = "자세히 보기" }: AnnouncementProps) {
  if (!message.trim()) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-gradient-to-r from-violet-900/40 via-purple-900/30 to-fuchsia-900/40 border-y border-gray-800 py-3 px-6"
    >
      <div className="container mx-auto max-w-6xl flex flex-wrap items-center justify-center gap-2 text-center">
        <span className="text-amber-400 font-medium">📢 새 소식</span>
        <span className="text-gray-300">{message}</span>
        {href && (
          <a
            href={href}
            {...(href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="text-purple-300 hover:text-purple-200 underline text-sm font-medium"
          >
            {linkLabel}
          </a>
        )}
      </div>
    </motion.section>
  )
}
