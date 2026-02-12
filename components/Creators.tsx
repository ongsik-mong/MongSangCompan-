"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface Creator {
  name: string
  category: string
  subscribers?: string
  description: string
  image: string
  /** 스트리머 상세 프로필 (있으면 큰 카드로 표시) */
  streamer?: {
    species?: string
    age?: number | string
    birthday?: string
    osMark?: string
    hashtags: { label: string; tag: string }[]
    manager?: string
    chzzk?: string
    /** 유튜브 채널 URL */
    youtubeChannel?: string
    /** 유튜브 커버곡 영상 URL (있으면 카드에 "커버곡 보기" 링크 표시) */
    youtubeCover?: string
    theme?: "rose" | "sky" | "violet" | "lilac"
  }
}

export default function Creators() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const creators: Creator[] = [
    {
      name: "홍서월",
      category: "스트리머",
      description: "몽상컴퍼니 소속 버튜버. 도깨비 종족의 홍서월과 함께해요 🌕",
      image: "/creators/hong-seowol.png",
      streamer: {
        species: "도깨비",
        birthday: "11/11",
        osMark: "🌕 ⚖️",
        hashtags: [
          { label: "팬아트", tag: "#Seowol_Art" },
          { label: "방송클립", tag: "#Seowol_live" },
          { label: "일상", tag: "#서월아_여기" },
        ],
        manager: "@cho__913",
        chzzk: "https://chzzk.naver.com/227b431ef15d1085ba29f54b8a7048fd",
        youtubeChannel: "https://www.youtube.com/@%ED%99%8D%EC%84%9C%EC%9B%94",
        theme: "rose",
      },
    },
    {
      name: "연하온",
      category: "스트리머",
      description: "몽상컴퍼니 소속 버튜버. 별의 정령 연하온과 함께해요 ⭐️☁️",
      image: "/creators/yeon-haon.png",
      streamer: {
        species: "별의 정령",
        birthday: "5/11",
        osMark: "⭐️ ☁️",
        hashtags: [
          { label: "팬아트", tag: "#Haon_Art" },
          { label: "방송클립", tag: "#Haon_Live" },
          { label: "일상", tag: "#Haon_Here" },
        ],
        manager: "@cho__913",
        chzzk: "https://chzzk.naver.com/da098b7b6def60b21ba450c110bf5239",
        youtubeChannel: "https://www.youtube.com/@yeonhaon",
        theme: "sky",
      },
    },
    {
      name: "자두뇨끼",
      category: "스트리머",
      description: "몽상컴퍼니 소속 스트리머. CHZZK에서 만나요 🎀🍡",
      image: "/creators/zadu-gnocchi.png",
      streamer: {
        species: "뇨끼",
        birthday: "10/20",
        osMark: "🎀 🍡",
        hashtags: [
          { label: "라이브", tag: "#Zadu_Live" },
          { label: "팬아트", tag: "#Zadu_Art" },
          { label: "클립", tag: "#Zadu_Clip" },
        ],
        chzzk: "https://chzzk.naver.com/55cad23e436b9b31f5e0fffe3d588194",
        youtubeChannel: "https://www.youtube.com/@zadugnocchi",
        theme: "rose",
      },
    },
    {
      name: "하루나엘",
      category: "스트리머",
      description: "몽상컴퍼니(@m_ong_sang) 소속. 하늘에서 바다로 내려온 타락천사.",
      image: "/creators/harunael.png",
      streamer: {
        species: "타락천사",
        birthday: "2/3",
        osMark: "☪",
        hashtags: [],
        chzzk: "https://chzzk.naver.com/3d11f301d71cce5bcd1e96bbaec314be",
        youtubeChannel: "https://www.youtube.com/@H4RuNA.L",
        theme: "violet",
      },
    },
    {
      name: "쿠마루 KUMARU",
      category: "스트리머",
      description: "몽상컴퍼니 소속 스트리머. 🪻 쿠마루와 함께해요 🩷🍭",
      image: "/creators/kumaru.png",
      streamer: {
        species: "메이드고양이",
        age: 2400,
        birthday: "7/31",
        osMark: "🩷 🍭",
        hashtags: [
          { label: "라이브", tag: "#KUMARU_LIVE" },
          { label: "팬아트", tag: "#KUMARU_ART" },
        ],
        chzzk: "https://chzzk.naver.com/e6df84b539791aba763f533f87ce3342",
        youtubeChannel: "https://www.youtube.com/@%EC%BF%A0%EB%A7%88%EB%A3%A8",
        theme: "lilac",
      },
    },
  ]

  return (
    <section id="creators" ref={ref} className="py-20 px-6 bg-black" aria-labelledby="creators-heading">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 id="creators-heading" className="text-4xl md:text-5xl font-bold text-white mb-4">
            우리의 크리에이터
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-2">
            다양한 분야에서 활동하는 몽상컴퍼니의 크리에이터들을 만나보세요
          </p>
          <p className="text-sm text-purple-300/90 max-w-2xl mx-auto">
            CHZZK에서 실시간 방송을, 유튜브에서 영상·음원을 만나보실 수 있어요.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {creators.map((creator, index) => (
            <motion.div
              key={creator.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative overflow-hidden rounded-2xl border cursor-pointer ${
                creator.streamer
                  ? creator.streamer.theme === "sky"
                    ? "md:col-span-2 lg:col-span-1 bg-gradient-to-br from-sky-900/40 to-blue-900/30 border-sky-600/50"
                    : creator.streamer.theme === "violet"
                    ? "md:col-span-2 lg:col-span-1 bg-gradient-to-br from-violet-900/50 to-fuchsia-900/30 border-violet-600/50"
                    : creator.streamer.theme === "lilac"
                    ? "md:col-span-2 lg:col-span-1 bg-gradient-to-br from-purple-900/40 to-pink-900/30 border-purple-500/50"
                    : "md:col-span-2 lg:col-span-1 bg-gradient-to-br from-rose-900/40 to-pink-900/30 border-rose-700/50"
                  : "bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700"
              }`}
            >
              <div className={`relative overflow-hidden ${creator.streamer ? "h-72" : "h-64"}`}>
                <motion.img
                  src={creator.image}
                  alt={creator.name}
                  className="w-full h-full object-cover object-top"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      creator.streamer
                        ?                       creator.streamer.theme === "sky"
                          ? "bg-sky-500/90 text-white"
                          : creator.streamer.theme === "violet"
                          ? "bg-violet-500/90 text-white"
                          : creator.streamer.theme === "lilac"
                          ? "bg-purple-500/90 text-white"
                          : "bg-rose-500/90 text-white"
                        : "bg-purple-500/80 text-white"
                    }`}>
                      {creator.category}
                    </span>
                    {creator.subscribers && (
                      <span className="text-white font-semibold text-sm">{creator.subscribers}</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{creator.name}</h3>
                {creator.streamer && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-300 mb-3">
                    {creator.streamer.species && (
                      <span>종족: {creator.streamer.species}</span>
                    )}
                    {creator.streamer.age != null && (
                      <span>나이: {creator.streamer.age}</span>
                    )}
                    {creator.streamer.birthday && (
                      <span>생일: {creator.streamer.birthday}</span>
                    )}
                    {creator.streamer.osMark && (
                      <span className="text-amber-200">오시마크 {creator.streamer.osMark}</span>
                    )}
                  </div>
                )}
                <p className="text-gray-400 text-sm mb-3">{creator.description}</p>
                {creator.streamer && (
                  <div className="space-y-2 pt-2 border-t border-gray-600">
                    {creator.streamer.hashtags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {creator.streamer.hashtags.map((h) => (
                        <span
                          key={h.tag}
                          className="px-2 py-1 bg-gray-700/80 rounded text-xs text-gray-300"
                        >
                          {h.label} {h.tag}
                        </span>
                      ))}
                    </div>
                    )}
                    {creator.streamer.chzzk && (
                      <a
                        href={creator.streamer.chzzk}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-pink-300 hover:text-pink-200 underline flex items-center gap-1.5"
                      >
                        <img src="/chzzk-logo.png" alt="치지직" className="w-4 h-4 object-contain" />
                        CHZZK 방송 보기
                      </a>
                    )}
                    {creator.streamer.youtubeChannel && (
                      <a
                        href={creator.streamer.youtubeChannel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-red-400 hover:text-red-300 underline flex items-center gap-1.5"
                      >
                        <img src="/youtube-logo.png" alt="유튜브" className="w-4 h-4 object-contain" />
                        유튜브 채널
                      </a>
                    )}
                    {creator.streamer.youtubeCover && (
                      <a
                        href={creator.streamer.youtubeCover}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-red-400 hover:text-red-300 underline flex items-center gap-1.5"
                      >
                        <img src="/youtube-logo.png" alt="유튜브" className="w-4 h-4 object-contain" />
                        유튜브 커버곡 보기
                      </a>
                    )}
                    {creator.streamer.manager && (
                      <p className={`text-xs ${
                        creator.streamer.theme === "sky" ? "text-sky-200/90" :
                        creator.streamer.theme === "violet" ? "text-violet-200/90" :
                        creator.streamer.theme === "lilac" ? "text-purple-200/90" : "text-rose-200/90"
                      }`}>
                    
                      </p>
                    )}
                  </div>
                )}
                {!creator.streamer && (
                  <p className="text-gray-400">{creator.description}</p>
                )}
              </div>
              <div className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                creator.streamer
                  ? creator.streamer.theme === "sky"
                    ? "bg-gradient-to-r from-sky-600/0 to-blue-600/0 group-hover:from-sky-600/10 group-hover:to-blue-600/10"
                    : creator.streamer.theme === "violet"
                    ? "bg-gradient-to-r from-violet-600/0 to-fuchsia-600/0 group-hover:from-violet-600/10 group-hover:to-fuchsia-600/10"
                    : creator.streamer.theme === "lilac"
                    ? "bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10"
                    : "bg-gradient-to-r from-rose-600/0 to-pink-600/0 group-hover:from-rose-600/10 group-hover:to-pink-600/10"
                  : "bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/20 group-hover:to-pink-600/20"
              }`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
