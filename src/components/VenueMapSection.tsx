import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

export function VenueMapSection() {
  const [showFullMapModal, setShowFullMapModal] = useState(false);
  const [mapImageError, setMapImageError] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  useEffect(() => {
    if (!showFullMapModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowFullMapModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showFullMapModal]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${WEDDING_DATA.venue.address} ${WEDDING_DATA.venue.fullName}`
      );
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2000);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <section
      id="map"
      className="bg-paper px-7 pt-20 pb-16"
      aria-labelledby="map-heading"
    >
      <div className="max-w-md mx-auto">
        <h2 id="map-heading" className="font-editorial text-[20px] text-ink mb-8">
          오시는 길
        </h2>

        <p className="text-[16px] font-medium text-ink">{WEDDING_DATA.venue.name}</p>
        <p className="text-[14px] text-ink/80 mt-0.5">{WEDDING_DATA.venue.hall}</p>
        <div className="mt-3 flex items-center gap-3 text-[13px] text-mute">
          <span>{WEDDING_DATA.venue.address}</span>
          <button
            type="button"
            onClick={() => void handleCopyAddress()}
            className="min-h-[44px] -my-3 px-1 text-ink/80 underline decoration-ink/30 underline-offset-4 hover:text-ink cursor-pointer shrink-0"
            aria-live="polite"
          >
            {addressCopied ? '복사했어요' : '복사'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowFullMapModal(true)}
          aria-label="약도 크게 보기"
          className="mt-7 block w-full border border-line bg-white overflow-hidden cursor-zoom-in"
        >
          {!mapImageError ? (
            <img
              src={WEDDING_DATA.venue.mapImage}
              alt="밀리토피아호텔 웨딩센터 약도 및 남위례역 확대도"
              loading="lazy"
              onError={() => setMapImageError(true)}
              className="w-full h-auto block"
            />
          ) : (
            <span className="block py-20 px-6 text-center text-sm text-mute">
              약도를 불러오지 못했습니다. 아래 지도 앱으로 확인해 주세요.
            </span>
          )}
        </button>

        <div className="mt-2 grid grid-cols-2 gap-px bg-line border border-line">
          <a
            href={WEDDING_DATA.venue.kakaoMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] bg-paper text-[13px] text-ink inline-flex items-center justify-center hover:bg-white transition-colors"
          >
            카카오맵으로 열기
          </a>
          <a
            href={WEDDING_DATA.venue.naverMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] bg-paper text-[13px] text-ink inline-flex items-center justify-center hover:bg-white transition-colors"
          >
            네이버 지도로 열기
          </a>
        </div>

        <div className="mt-12 space-y-9">
          {WEDDING_DATA.transitSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-[14px] font-semibold text-ink mb-3">{section.title}</h3>
              <div className="space-y-4">
                {section.groups.map((group, idx) => (
                  <div key={group.label ?? idx}>
                    {group.label && (
                      <p className="text-[13px] text-mute mb-1">{group.label}</p>
                    )}
                    <ul className="space-y-1.5 text-[14px] text-ink/85 leading-[1.65]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {section.footerNote && (
                <div className="mt-3 text-[13px] text-mute space-y-0.5">
                  {section.footerNote.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Map Modal */}
      {showFullMapModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="약도 크게 보기"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowFullMapModal(false)}
        >
          <button
            type="button"
            onClick={() => setShowFullMapModal(false)}
            aria-label="약도 닫기"
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <img
            src={WEDDING_DATA.venue.mapImage}
            alt="밀리토피아호텔 웨딩센터 약도 및 남위례역 확대도"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] max-w-full bg-white object-contain"
          />
        </div>
      )}
    </section>
  );
}
