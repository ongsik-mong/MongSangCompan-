"use client"

import { useState, useEffect } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef } from "react"

/** 스트리머당 인기 클립 1개 (수동 관리). 치지직 클립 URL */
export interface CreatorClipItem {
  title?: string
  videoId?: string
  url: string
}

export interface CreatorClipsData {
  creatorName: string
  clips: CreatorClipItem[]
}

/** 한 명당 클립 1개, 한 줄에 표시 */
const creatorClipsData: CreatorClipsData[] = [
  { creatorName: "홍서월", clips: [{ url: "https://chzzk.naver.com/clips/NZCEIhNGfd" }] },
  { creatorName: "연하온", clips: [{ url: "https://chzzk.naver.com/clips/6GsCgUqWL8" }] },
  { creatorName: "자두뇨끼", clips: [{ url: "https://chzzk.naver.com/clips/TMj5BqkuLi" }] },
  { creatorName: "하루나엘", clips: [{ url: "https://chzzk.naver.com/clips/a7c10sy4hr" }] },
  { creatorName: "쿠마루 KUMARU", clips: [{ url: "https://chzzk.naver.com/clips/jo7RBYLyuJ" }] },
]

function getYouTubeVideoId(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname.includes("youtube.com") && u.searchParams.has("v")) return u.searchParams.get("v")
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null
  } catch {
    return null
  }
  return null
}

const CREATOR_ACCENT: Record<string, { bg: string; border: string; play: string }> = {
  "홍서월": { bg: "from-rose-900/30 to-gray-800", border: "border-rose-500/30", play: "bg-rose-500" },
  "연하온": { bg: "from-sky-900/30 to-gray-800", border: "border-sky-500/30", play: "bg-sky-500" },
  "자두뇨끼": { bg: "from-pink-900/30 to-gray-800", border: "border-pink-500/30", play: "bg-pink-500" },
  "하루나엘": { bg: "from-violet-900/30 to-gray-800", border: "border-violet-500/30", play: "bg-violet-500" },
  "쿠마루 KUMARU": { bg: "from-purple-900/30 to-gray-800", border: "border-purple-500/30", play: "bg-purple-500" },
}
const CREATOR_IMAGE: Record<string, string> = {
  "홍서월": "/creators/hong-seowol.png",
  "연하온": "/creators/yeon-haon.png",
  "자두뇨끼": "/creators/zadu-gnocchi.png",
  "하루나엘": "/creators/harunael.png",
  "쿠마루 KUMARU": "/creators/kumaru.png",
}
function getCreatorAccent(name: string) {
  return CREATOR_ACCENT[name] ?? { bg: "from-gray-800 to-gray-800", border: "border-gray-600", play: "bg-purple-500" }
}
function getCreatorImage(name: string) {
  return CREATOR_IMAGE[name] ?? ""
}

/** 클립 모달: 치지직 영역 높이를 줄이려면 chzzkMaxHeight 값을 낮추면 됨 */
const CLIP_MODAL = {
  chzzkMaxWidth: "40rem",   // 치지직 모달 너비
  chzzkMaxHeight: "75vh",   // 치지직 영역 최대 높이 — 줄이면 모달 높이 감소 (예: "70vh", "500px")
}

// 쿠마루님 클립 카드: 배경 이미지로 확대+위치 조절 (background-position이 확실히 반영됨)
// posX: 가로 0=왼쪽, 50=가운데, 100=오른쪽
// posY: 세로 0=맨 위, 100=맨 아래 — 상체가 아래에 있으면 100으로
const KUMARU_CLIP_IMAGE = {
  scalePercent: 280, // 확대 비율 (100=원본, 280=2.8배)
  posX: 50,
  posY: 0,
}

export default function CreatorClips() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const [openClip, setOpenClip] = useState<{ videoId?: string; url?: string; title?: string } | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenClip(null)
    }
    if (openClip) {
      document.addEventListener("keydown", onKeyDown)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [openClip])

  return (
    <section id="clips" ref={ref} className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black" aria-labelledby="clips-heading">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 id="clips-heading" className="text-4xl md:text-5xl font-bold text-white mb-4">
            크리에이터 인기 클립
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            스트리머별 인기 클립을 만나보세요
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5">
          {creatorClipsData.map((creator, cIndex) => {
            const clip = creator.clips[0]
            if (!clip) return null
            const accent = getCreatorAccent(creator.creatorName)
            const ytId = clip.videoId ?? getYouTubeVideoId(clip.url)
            const isYouTube = !!ytId
            const openPayload = isYouTube ? { videoId: ytId!, title: clip.title } : { url: clip.url, title: clip.title }

            if (isYouTube) {
              return (
                <motion.div
                  key={creator.creatorName}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: cIndex * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setOpenClip(openPayload)}
                  onKeyDown={(e) => e.key === "Enter" && setOpenClip(openPayload)}
                  role="button"
                  tabIndex={0}
                  className="rounded-xl overflow-hidden bg-gray-800 border border-gray-600 cursor-pointer group"
                >
                  <div className="aspect-[9/16] relative">
                    <img
                      src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                      alt={`${creator.creatorName} 인기 클립`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-red-600/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5 text-white ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-white font-medium text-sm py-2 px-1 truncate">
                    {creator.creatorName}
                  </p>
                </motion.div>
              )
            }

            const streamerImage = getCreatorImage(creator.creatorName)
            return (
              <motion.div
                key={creator.creatorName}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: cIndex * 0.05 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setOpenClip(openPayload)}
                onKeyDown={(e) => e.key === "Enter" && setOpenClip(openPayload)}
                role="button"
                tabIndex={0}
                className={`rounded-xl overflow-hidden border ${accent.border} cursor-pointer group bg-gray-800`}
              >
                <div className="aspect-[9/16] relative">
                  {streamerImage ? (
                    creator.creatorName === "쿠마루 KUMARU" ? (
                      <div
                        className="absolute inset-0 w-full h-full bg-cover bg-no-repeat bg-center"
                        style={{
                          backgroundImage: `url(${streamerImage})`,
                          backgroundSize: `${KUMARU_CLIP_IMAGE.scalePercent}%`,
                          backgroundPosition: `${KUMARU_CLIP_IMAGE.posX}% ${KUMARU_CLIP_IMAGE.posY}%`,
                        }}
                        role="img"
                        aria-hidden={true}
                      />
                    ) : (
                      <img
                        src={streamerImage}
                        alt={`${creator.creatorName} 인기 클립`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-b ${accent.bg}`} />
                  )}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-10 h-10 rounded-full ${accent.play} flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-lg`}>
                      <svg className="w-5 h-5 text-white ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="text-center text-white font-medium text-sm py-2 px-1 truncate">
                  {creator.creatorName}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* 클립 모달 - 오리지널/커버곡 모달과 동일한 스타일 */}
      <AnimatePresence>
        {openClip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.82)" }}
            onClick={() => setOpenClip(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-[96vw] flex-shrink-0 rounded-xl overflow-hidden shadow-2xl"
              style={{
                backgroundColor: "#4b5563",
                border: "2px solid #6b7280",
                maxWidth: openClip.videoId ? "56rem" : CLIP_MODAL.chzzkMaxWidth,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpenClip(null)}
                className="absolute z-20 w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                style={{ backgroundColor: "#374151", color: "#fff", border: "1px solid #4b5563", top: "0.5rem", right: "0.5rem" }}
                aria-label="닫기"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {openClip.videoId ? (
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${openClip.videoId}?autoplay=1`}
                    title={openClip.title ?? "클립"}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              ) : openClip.url ? (
                <>
                  <div
                    className="relative w-full overflow-hidden bg-black"
                    style={{ aspectRatio: "9/16", maxHeight: CLIP_MODAL.chzzkMaxHeight }}
                  >
                    <iframe
                      src={`${openClip.url}${openClip.url.includes("?") ? "&" : "?"}autoplay=1`}
                      title={openClip.title ?? "클립"}
                      className="absolute border-0"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      style={{
                        width: "calc(100% + 120px)",
                        height: "calc(100% + 120px)",
                        top: -60,
                        left: -60,
                        maxWidth: "none",
                      }}
                    />
                  </div>
                  <a
                    href={openClip.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2.5 text-center text-sm transition-colors"
                    style={{ color: "#9ca3af" }}
                  >
                    새 탭에서 보기
                  </a>
                </>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
