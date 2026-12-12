import { useEffect, useState } from 'react';
import { Check, MessageCircle, Pause, Volume2 } from 'lucide-react';
import { AccountsSection } from './components/AccountsSection';
import { CeremonySection } from './components/CeremonySection';
import { HeroCover } from './components/HeroCover';
import { PhotoSlideshowModal } from './components/PhotoSlideshowModal';
import { VenueMapSection } from './components/VenueMapSection';
import { WEDDING_DATA } from './data/weddingData';
import { shareWeddingToKakao } from './utils/kakaoShare';
import { weddingMusicPlayer } from './utils/weddingMusic';

export default function App() {
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [slideshow, setSlideshow] = useState<{ isOpen: boolean; initialIndex: number }>({
    isOpen: false,
    initialIndex: 0,
  });

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(240, window.innerHeight * 0.72);
      setShowStickyNav(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      weddingMusicPlayer.stop();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleMusic = async () => {
    const playing = await weddingMusicPlayer.toggle();
    setMusicPlaying(playing);
  };

  const handleKakaoShare = async () => {
    const outcome = await shareWeddingToKakao();
    if (outcome === 'copied') {
      setShareFeedback('카카오톡에 붙여넣을 수 있도록 청첩장 문구와 링크가 복사되었습니다.');
      setTimeout(() => setShareFeedback(null), 3000);
    } else if (outcome === 'failed') {
      setShareFeedback('주소창 링크를 복사해 주세요.');
      setTimeout(() => setShareFeedback(null), 3000);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('링크를 복사했어요.');
      setTimeout(() => setShareFeedback(null), 2500);
    } catch {
      setShareFeedback(null);
    }
  };

  return (
    <div className="min-h-screen bg-wall text-ink">
      {/* Minimal Sticky Top Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[50px] bg-wall/90 backdrop-blur-md border-b border-line transition-all duration-200 ${
          showStickyNav
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="h-full max-w-3xl mx-auto px-5 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('top');
            }}
            className="font-editorial text-[14px] text-ink whitespace-nowrap shrink-0"
          >
            {WEDDING_DATA.groom.firstName}, {WEDDING_DATA.bride.firstName}
          </a>

          <nav
            aria-label="청첩장 메뉴"
            className="flex items-center gap-4 md:gap-6 text-[12px] md:text-sm text-mute"
          >
            <a
              href="#ceremony"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('ceremony');
              }}
              className="min-h-[44px] inline-flex items-center hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              모시는 글
            </a>
            <a
              href="#map"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('map');
              }}
              className="min-h-[44px] inline-flex items-center hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              오시는 길
            </a>
            <a
              href="#accounts"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('accounts');
              }}
              className="min-h-[44px] inline-flex items-center hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              마음 전하실 곳
            </a>
          </nav>

          <button
            type="button"
            onClick={() => void handleToggleMusic()}
            aria-label={musicPlaying ? '배경음악 끄기' : '배경음악 켜기'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center text-ink/70 hover:text-ink cursor-pointer shrink-0"
          >
            {musicPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {shareFeedback && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] px-4 py-3 bg-ink text-paper text-[13px] flex items-center gap-2"
        >
          <Check className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{shareFeedback}</span>
        </div>
      )}

      <main>
        <HeroCover
          onScrollDown={() => scrollToSection('ceremony')}
          onOpenSlideshow={(index) => setSlideshow({ isOpen: true, initialIndex: index })}
          musicPlaying={musicPlaying}
          onToggleMusic={() => void handleToggleMusic()}
        />

        <CeremonySection
          onOpenSlideshow={(index) => setSlideshow({ isOpen: true, initialIndex: index })}
        />

        <VenueMapSection />

        <AccountsSection />
      </main>

      <PhotoSlideshowModal
        photos={WEDDING_DATA.photos}
        initialIndex={slideshow.initialIndex}
        isOpen={slideshow.isOpen}
        onClose={() => setSlideshow((prev) => ({ ...prev, isOpen: false }))}
      />

      <footer className="bg-paper px-7 pt-14 pb-[calc(env(safe-area-inset-bottom,0px)+3.5rem)]">
        <div className="max-w-md mx-auto">
          <p className="font-editorial text-[17px] text-ink">
            {WEDDING_DATA.groom.fullName}, {WEDDING_DATA.bride.fullName}
          </p>
          <p className="mt-1 text-[13px] text-mute">
            {WEDDING_DATA.date.displayFull}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleKakaoShare()}
              className="min-h-[44px] px-4 bg-[#FEE500] text-[#191919] text-[13px] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>카카오톡으로 보내기</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopyUrl()}
              className="min-h-[44px] px-4 border border-line text-[13px] text-ink hover:border-ink/40 cursor-pointer"
            >
              링크 복사
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('top')}
              className="ml-auto min-h-[44px] px-1 text-[13px] text-mute underline decoration-mute/40 underline-offset-[6px] hover:text-ink cursor-pointer"
            >
              처음으로
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
