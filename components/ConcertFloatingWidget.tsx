"use client"

import { useState } from "react"

const CONCERT_URL = "https://x.com/fantrie_virtual/status/2016308461483761801"
const BANNER_IMAGE = "/concert-banner.png" // public/concert-banner.png 에 배너 이미지 넣으면 표시됨

export default function ConcertFloatingWidget() {
  const [imgError, setImgError] = useState(false)

  return (
    <a
      href={CONCERT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 top-1/2 z-30 -translate-y-1/2 w-[130px] flex-shrink-0 rounded-xl overflow-hidden border-2 border-pink-500/60 bg-gray-900/95 shadow-xl hover:border-pink-400 hover:shadow-pink-500/20 transition-all duration-300 hover:scale-[1.02]"
      aria-label="콘서트 예매 안내"
    >
      <div className="p-2 text-center">
        <p className="text-xs font-bold text-pink-300 uppercase tracking-wider">
          콘서트 예매
        </p>
      </div>
      <div className="aspect-[4/5] w-full min-h-[140px] bg-gradient-to-b from-pink-900/30 to-gray-900 flex items-center justify-center overflow-hidden">
        {!imgError ? (
          <img
            src={BANNER_IMAGE}
            alt=""
            className="w-full h-full object-cover object-center"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="text-2xl" aria-hidden>🎫</span>
        )}
      </div>
      <p className="text-center text-[10px] text-gray-400 py-2 px-1.5 border-t border-gray-700">
        배너를 참고
      </p>
    </a>
  )
}
