import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

interface HeroCoverProps {
  onScrollDown: () => void;
  onOpenSlideshow: (index: number) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

export function HeroCover({
  onScrollDown,
  onOpenSlideshow,
  musicPlaying,
  onToggleMusic,
}: HeroCoverProps) {
  const [imageError, setImageError] = useState(false);
  const coverPhoto = WEDDING_DATA.photos[0];
  const { groom, bride, date, venue } = WEDDING_DATA;

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-wall select-none"
      aria-labelledby="wedding-title"
    >
      {!imageError && (
        <button
          type="button"
          onClick={() => onOpenSlideshow(0)}
          aria-label={`${coverPhoto.alt} 크게 보기`}
          className="absolute inset-0 z-0 block h-full w-full cursor-zoom-in"
        >
          <img
            src={coverPhoto.src}
            alt=""
            fetchPriority="high"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[38%_100%]"
          />
        </button>
      )}

      {/* 사진 위쪽의 빈 벽에 글씨를 얹는다. 오버레이 없이 먹색 그대로. */}
      <div className="pointer-events-none relative z-10 h-full max-w-xl mx-auto px-7 pt-[max(env(safe-area-inset-top),1.75rem)] flex flex-col text-ink">
        <div className="flex items-start justify-between">
          <p className="ink-in text-[13px] leading-[1.7] tracking-[0.02em] text-ink/80 tabular-nums">
            {date.year}년 {date.month}월 {date.day}일 {date.weekday}
            <br />
            {date.timeLabel}, {venue.name}
          </p>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicPlaying ? '배경음악 끄기' : '배경음악 켜기'}
            aria-pressed={musicPlaying}
            className="pointer-events-auto -mr-3 -mt-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-ink/70 hover:text-ink transition-colors cursor-pointer"
          >
            {musicPlaying ? (
              <Volume2 className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <VolumeX className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>

        <h1
          id="wedding-title"
          className="font-editorial font-light text-ink mt-[9svh] text-[44px] leading-[1.18] tracking-[-0.01em]"
        >
          <span className="ink-in block">{groom.firstName}</span>
          <span className="ink-in-late block pl-[1.6em]">
            <span className="text-[0.42em] align-middle text-mute mr-3 tracking-normal">그리고</span>
            {bride.firstName}
          </span>
          <span className="sr-only">
            {groom.fullName}, {bride.fullName} 결혼합니다
          </span>
        </h1>
      </div>

      <button
        type="button"
        onClick={onScrollDown}
        className="absolute z-10 bottom-[max(env(safe-area-inset-bottom),1.25rem)] right-6 min-h-[44px] px-1 text-[12px] text-ink/70 underline decoration-ink/30 underline-offset-[6px] hover:text-ink cursor-pointer"
      >
        모시는 글 보기
      </button>
    </section>
  );
}
