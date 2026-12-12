import { useState } from 'react';
import { downloadWeddingIcs, WEDDING_DATA } from '../data/weddingData';

interface CeremonySectionProps {
  onOpenSlideshow: (index: number) => void;
}

const INITIAL_PHOTO_COUNT = 6; // 큰 사진 1 + 작은 사진 4 + 큰 사진 1로 끝나게

export function CeremonySection({ onOpenSlideshow }: CeremonySectionProps) {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const { groom, bride, date, venue, greeting } = WEDDING_DATA;

  // 2027년 4월 1일은 목요일 (일=0 … 목=4)
  const aprilDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const leadingBlanks = 4;
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

  const galleryPhotos = WEDDING_DATA.photos.slice(1);
  const visiblePhotos = showAllPhotos
    ? galleryPhotos
    : galleryPhotos.slice(0, INITIAL_PHOTO_COUNT);
  const hiddenCount = galleryPhotos.length - INITIAL_PHOTO_COUNT;

  return (
    <>
      {/* 모시는 글: 종이 위에 쓴 편지처럼 가운데 정렬 */}
      <section
        id="ceremony"
        className="bg-paper px-7 pt-20 pb-16"
        aria-labelledby="ceremony-heading"
      >
        <div className="max-w-md mx-auto text-center">
          <h2
            id="ceremony-heading"
            className="font-editorial text-[20px] text-ink mb-10"
          >
            모시는 글
          </h2>

          <div className="font-editorial font-light text-[15px] text-ink/85 leading-[1.95]">
            {greeting.map((line, idx) =>
              line === '' ? (
                <div key={idx} className="h-3" aria-hidden="true" />
              ) : (
                <p key={idx}>{line}</p>
              )
            )}
          </div>

          <dl className="mt-14 inline-grid grid-cols-[auto_auto_auto] gap-x-3 gap-y-3 text-[15px] text-left items-baseline">
            {[groom, bride].map((person) => (
              <div key={person.fullName} className="contents">
                <dt className="text-ink/80">
                  {person.father}, {person.mother}
                </dt>
                <dd className="text-[13px] text-mute">의 {person.order}</dd>
                <dd className="font-editorial text-[18px] text-ink">{person.firstName}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 사진: 크기를 섞은 2열 그리드 */}
      <section className="px-3 pt-3 pb-14" aria-label="웨딩 사진">
        <div className="max-w-xl mx-auto grid grid-cols-2 gap-1.5">
          {visiblePhotos.map((photo, idx) => {
            const isWide = idx % 5 === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenSlideshow(idx + 1)}
                aria-label={`${photo.alt} 크게 보기`}
                className={`relative overflow-hidden bg-line cursor-zoom-in ${
                  isWide ? 'col-span-2 aspect-[4/5]' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={photo.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>

        {!showAllPhotos && hiddenCount > 0 && (
          <div className="max-w-xl mx-auto mt-5 text-center">
            <button
              type="button"
              onClick={() => setShowAllPhotos(true)}
              className="min-h-[44px] px-4 text-[13px] text-ink/80 underline decoration-ink/30 underline-offset-[6px] hover:text-ink cursor-pointer"
            >
              사진 {hiddenCount}장 더 보기
            </button>
          </div>
        )}
      </section>

      {/* 날짜 */}
      <section className="px-7 pb-16" aria-labelledby="date-heading">
        <div className="max-w-xs mx-auto">
          <h2 id="date-heading" className="sr-only">
            예식 날짜
          </h2>
          <p className="font-editorial text-[17px] text-ink text-center">{date.displayFull}</p>
          <p className="mt-1 text-[13px] text-mute text-center">{venue.fullName}</p>

          <div className="mt-9 pt-7 border-t border-line">
            <p className="font-editorial font-light text-[28px] text-ink mb-5 text-center tabular-nums">
              4월
            </p>
            <div className="grid grid-cols-7 text-center text-[11px] text-mute mb-3">
              {weekdays.map((day, idx) => (
                <span key={day} className={idx === 0 ? 'text-rose' : undefined}>
                  {day}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-2 text-center text-[14px] tabular-nums">
              {Array.from({ length: leadingBlanks }).map((_, i) => (
                <span key={`blank-${i}`} />
              ))}
              {aprilDays.map((day) => {
                const isWeddingDay = day === date.day;
                const isSunday = (leadingBlanks + day - 1) % 7 === 0;
                return (
                  <span
                    key={day}
                    className={`h-8 flex items-center justify-center ${
                      isWeddingDay
                        ? 'text-rose font-semibold'
                        : isSunday
                          ? 'text-rose/70'
                          : 'text-ink/75'
                    }`}
                  >
                    <span
                      className={
                        isWeddingDay ? 'border-b border-rose pb-0.5 leading-none' : undefined
                      }
                    >
                      {day}
                    </span>
                    {isWeddingDay && <span className="sr-only"> 예식일</span>}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={downloadWeddingIcs}
              className="min-h-[44px] px-4 text-[13px] text-ink/80 underline decoration-ink/30 underline-offset-[6px] hover:text-ink cursor-pointer"
            >
              캘린더에 일정 저장
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
