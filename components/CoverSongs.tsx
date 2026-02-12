"use client"

import { useState, useEffect } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef } from "react"

/** 곡 한 개 (리스트용) */
export interface SongEntry {
  title: string
  videoId: string
}

/** 크리에이터별 오리지널/커버 곡 리스트 */
export interface CreatorSongList {
  creatorName: string
  originals: SongEntry[]
  covers: SongEntry[]
}

const creatorSongLists: CreatorSongList[] = [
  {
    creatorName: "홍서월",
    originals: [
      { title: "꽃숨", videoId: "TfE3zqFFmDE" },
      { title: "Dream on!", videoId: "ezs_DxPKSl0" },
    ],
    covers: [
      { title: "Drowning", videoId: "1lQWixe6jB0" },
      { title: "Not a Dream", videoId: "ePcLvVN2nP8" },
      { title: "Sweet Dreams, My Dear", videoId: "0d4cKA55HFY" },
    ],
  },
  {
    creatorName: "연하온",
    originals: [{ title: "오리지널곡", videoId: "MEnaTCbjURk" }],
    covers: [],
  },
  {
    creatorName: "자두뇨끼",
    originals: [],
    covers: [{ title: "커버곡", videoId: "JczFyroKusA" }],
  },
  {
    creatorName: "하루나엘",
    originals: [],
    covers: [
      { title: "로쿠데나시 - 모호함", videoId: "W-LzDoqBMQs" },
      { title: "하츠네 미쿠(미키토P) - 소녀레이", videoId: "QHKM_DXBmFo" },
      { title: "구미(164P) - 천성의 약함", videoId: "_km8-0iXCpw" },
      { title: "로쿠데나시 - 오직목소리하나", videoId: "_km8-0iXCpw" },
    ],
  },
  {
    creatorName: "쿠마루 KUMARU",
    originals: [],
    covers: [{ title: "커버곡", videoId: "hPzrOQ1Or7o" }],
  },
]

/** 표지용: 그라데이션 배경 (Tailwind gradient 클래스) */
const CREATOR_COVER_GRADIENT: Record<string, string> = {
  "홍서월": "from-rose-200 via-rose-100 to-pink-100",
  "연하온": "from-sky-200 via-sky-100 to-blue-100",
  "자두뇨끼": "from-pink-200 via-pink-50 to-white",
  "하루나엘": "from-slate-800 via-slate-700 to-blue-900",
  "쿠마루 KUMARU": "from-slate-200 via-gray-100 to-slate-50",
}

/** 표지 가운데 오시마크 */
const CREATOR_OS_MARK: Record<string, string> = {
  "홍서월": "🌕",
  "연하온": "⭐️",
  "자두뇨끼": "🎀",
  "하루나엘": "☪",
  "쿠마루 KUMARU": "🩷",
}

const shelfCovers = creatorSongLists.filter(
  (list) => list.originals.length > 0 || list.covers.length > 0
)

/** 한 권의 책 페이지: [표지, 곡1, 곡2, ...] */
type BookPage =
  | { type: "title"; creatorName: string; coverGradient: string; osMark: string }
  | { type: "song"; creatorName: string; song: SongEntry; songType: "original" | "cover" }

function buildBookPages(list: CreatorSongList): BookPage[] {
  const coverGradient = CREATOR_COVER_GRADIENT[list.creatorName] ?? "from-gray-400 to-gray-600"
  const osMark = CREATOR_OS_MARK[list.creatorName] ?? "♪"
  const pages: BookPage[] = [{ type: "title", creatorName: list.creatorName, coverGradient, osMark }]
  list.originals.forEach((song) => {
    pages.push({ type: "song", creatorName: list.creatorName, song, songType: "original" })
  })
  list.covers.forEach((song) => {
    pages.push({ type: "song", creatorName: list.creatorName, song, songType: "cover" })
  })
  return pages
}

const slideTransition = { type: "tween" as const, duration: 0.35, ease: [0.33, 1, 0.68, 1] }
const bookOpenTransition = { type: "tween" as const, duration: 0.45, ease: [0.33, 1, 0.68, 1] }
const bookCloseTransition = { type: "tween" as const, duration: 0.4, ease: [0.4, 0, 0.6, 1] }

export default function CoverSongs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const [selectedBook, setSelectedBook] = useState<CreatorSongList | null>(null)
  const [bookPageIndex, setBookPageIndex] = useState(0)
  const [flipDirection, setFlipDirection] = useState(0)
  const [isClosingBook, setIsClosingBook] = useState(false)

  const bookPages = selectedBook ? buildBookPages(selectedBook) : []
  const currentPage = bookPages[bookPageIndex]
  const canGoNext = bookPageIndex < bookPages.length - 1
  const canGoPrev = bookPageIndex > 0

  const openBook = (list: CreatorSongList) => {
    setSelectedBook(list)
    setBookPageIndex(0)
    setFlipDirection(0)
    setIsClosingBook(false)
  }

  const closeBook = () => {
    setIsClosingBook(true)
    setTimeout(() => {
      setSelectedBook(null)
      setBookPageIndex(0)
      setIsClosingBook(false)
    }, 420)
  }

  const goNextPage = () => {
    if (!canGoNext) return
    setFlipDirection(1)
    setBookPageIndex((i) => i + 1)
  }
  const goPrevPage = () => {
    if (!canGoPrev) return
    setFlipDirection(-1)
    setBookPageIndex((i) => i - 1)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedBook && !isClosingBook) closeBook()
      if (selectedBook && !isClosingBook) {
        if (e.key === "ArrowLeft") goPrevPage()
        if (e.key === "ArrowRight") goNextPage()
      }
    }
    if (selectedBook) {
      document.addEventListener("keydown", onKeyDown)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [selectedBook, isClosingBook, bookPageIndex])

  return (
    <section id="covers" ref={ref} className="py-20 px-6 bg-gradient-to-b from-black to-gray-900" aria-labelledby="covers-heading">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 id="covers-heading" className="text-4xl md:text-5xl font-bold text-white mb-4">
            크리에이터 음악
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            표지를 눌러 책을 열고 곡을 들어보세요
          </p>
        </motion.div>

        {shelfCovers.length === 0 ? (
          <p className="text-center text-gray-500 py-12">등록된 영상이 없습니다.</p>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap justify-center gap-6 md:gap-8"
          >
            {shelfCovers.map((list, i) => {
              const gradient = CREATOR_COVER_GRADIENT[list.creatorName] ?? "from-gray-400 to-gray-600"
              const osMark = CREATOR_OS_MARK[list.creatorName] ?? "♪"
              return (
                <motion.button
                  key={list.creatorName}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  onClick={() => openBook(list)}
                  className="group text-left rounded-xl overflow-hidden border-2 border-gray-500 shadow-xl hover:border-gray-400 hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 w-[160px] sm:w-[180px]"
                >
                  <div className={`aspect-[3/4] relative bg-gradient-to-b ${gradient}`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-5xl sm:text-6xl drop-shadow-md" aria-hidden>
                        {osMark}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute inset-0 flex flex-col justify-end p-4">
                      <span className="text-white font-bold text-lg drop-shadow-lg">
                        {list.creatorName}
                      </span>
                      <span className="text-white/90 text-sm mt-0.5">
                        오리지널 · 커버
                      </span>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </motion.div>
        )}
      </div>

      {/* 책 열림 오버레이: 확대 + 슬라이드 */}
      <AnimatePresence>
        {selectedBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.82)" }}
            onClick={(e) => e.target === e.currentTarget && closeBook()}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={
                isClosingBook
                  ? { scale: 0.85, opacity: 0 }
                  : {
                      scale: 1,
                      opacity: 1,
                      maxWidth: currentPage?.type === "song" ? "56rem" : "32rem",
                    }
              }
              exit={{ scale: 0.85, opacity: 0 }}
              transition={isClosingBook ? bookCloseTransition : bookOpenTransition}
              className="relative w-full max-w-[96vw] my-auto flex-shrink-0 flex flex-col"
              style={{ minWidth: "280px" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* X: 책 닫기 - 모달 안쪽에 배치해 잘리지 않게 */}
              <button
                type="button"
                onClick={closeBook}
                className="absolute z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                style={{ backgroundColor: "#374151", color: "#fff", border: "1px solid #4b5563", top: "0.5rem", right: "0.5rem" }}
                aria-label="책 닫기"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* 페이지 영역 - 높이 키움 */}
              <motion.div
                className="relative rounded-xl overflow-hidden shadow-2xl overflow-x-hidden"
                style={{
                  backgroundColor: "#4b5563",
                  border: "2px solid #6b7280",
                  minHeight: currentPage?.type === "song" ? 580 : 400,
                }}
                animate={{ minHeight: currentPage?.type === "song" ? 520 : 400 }}
                transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
              >
                <AnimatePresence mode="wait" custom={flipDirection}>
                  {currentPage && (
                    <motion.div
                      key={bookPageIndex}
                      custom={flipDirection}
                      initial={
                        flipDirection === 1
                          ? { x: 80, opacity: 0.5 }
                          : { x: -80, opacity: 0.5 }
                      }
                      animate={{ x: 0, opacity: 1 }}
                      exit={
                        flipDirection === 1
                          ? { x: -80, opacity: 0.5 }
                          : { x: 80, opacity: 0.5 }
                      }
                      transition={slideTransition}
                      className="p-6 md:p-8 absolute inset-0"
                    >
                      {currentPage.type === "title" ? (
                        <div className="flex flex-col items-center justify-center min-h-[320px] py-8">
                          <div
                            className={`w-36 h-44 rounded-xl overflow-hidden shadow-xl mb-6 bg-gradient-to-b ${currentPage.coverGradient} flex items-center justify-center border border-white/20`}
                          >
                            <span className="text-6xl drop-shadow-md" aria-hidden>
                              {currentPage.osMark}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold mb-2" style={{ color: "#ffffff" }}>{currentPage.creatorName}</h3>
                          <p className="text-sm mt-1" style={{ color: "#9ca3af" }}>곡을 넘겨보세요</p>
                        </div>
                      ) : (
                        <div className="flex flex-col min-h-[460px] pt-1 pb-4">
                          <div className="flex items-center justify-center gap-3 mb-2 flex-shrink-0">
                            <span
                              className="text-xs font-medium uppercase tracking-wider px-3 py-1 rounded-full"
                              style={
                                currentPage.songType === "original"
                                  ? { backgroundColor: "rgba(245,158,11,0.25)", color: "#fbbf24" }
                                  : { backgroundColor: "rgba(168,85,247,0.25)", color: "#c084fc" }
                              }
                            >
                              {currentPage.songType === "original" ? "오리지널" : "커버"}
                            </span>
                            <p className="text-lg md:text-xl font-bold" style={{ color: "#ffffff" }}>
                              {currentPage.song.title}
                            </p>
                          </div>
                          <div className="aspect-video w-full rounded-lg overflow-hidden flex-1 min-h-[280px]" style={{ backgroundColor: "#000" }}>
                            <iframe
                              src={`https://www.youtube.com/embed/${currentPage.song.videoId}?autoplay=1`}
                              title={`${currentPage.creatorName} - ${currentPage.song.title}`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                              className="w-full h-full"
                            />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* 이전/다음 페이지 - 항상 보이도록 */}
              <div className="flex items-center justify-center gap-4 mt-4 flex-shrink-0">
                <button
                  type="button"
                  onClick={goPrevPage}
                  disabled={!canGoPrev}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-colors disabled:opacity-30 disabled:pointer-events-none"
                  style={{ border: "1px solid #4b5563", backgroundColor: "#374151", color: "#e5e7eb" }}
                  aria-label="이전 페이지"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="text-sm tabular-nums" style={{ color: "#9ca3af" }}>
                  {bookPageIndex + 1} / {bookPages.length}
                </span>
                <button
                  type="button"
                  onClick={goNextPage}
                  disabled={!canGoNext}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-colors disabled:opacity-30 disabled:pointer-events-none"
                  style={{ border: "1px solid #4b5563", backgroundColor: "#374151", color: "#e5e7eb" }}
                  aria-label="다음 페이지"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
