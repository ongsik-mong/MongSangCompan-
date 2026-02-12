import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Announcement from "@/components/Announcement"
import About from "@/components/About"
import Stats from "@/components/Stats"
import Creators from "@/components/Creators"
import CoverSongs from "@/components/CoverSongs"
import CreatorClips from "@/components/CreatorClips"
import Portfolio from "@/components/Portfolio"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black" aria-label="몽상컴퍼니 메인 콘텐츠">
      <Header />
      <Hero />
      <Announcement
        message="몽상컴퍼니 크리에이터의 오리지널·커버곡을 만나보세요."
        href="#covers"
        linkLabel="크리에이터 음악 보기"
      />
      <About />
      <Stats />
      <Creators />
      <CoverSongs />
      <CreatorClips />
      <Portfolio />
      <Footer />
    </main>
  );
}
