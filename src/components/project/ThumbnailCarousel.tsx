'use client';

import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { formatIndex } from '@/components/layout/sections';
import { ICON_STROKE } from '@/components/ui/icon';

export interface Slide {
  src: string;
  alt: string;
  /** 화면 아래에 보여 줄 설명 */
  caption: string;
  /** public에 파일이 있는지 (서버에서 확인해 넘겨준다) */
  exists: boolean;
}

interface ThumbnailCarouselProps {
  projectName: string;
  /** 프로젝트 순번 (1부터) */
  index: number;
  slides: Slide[];
}

const SWIPE_THRESHOLD = 40;

function Placeholder({ position }: { position: number }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-rule bg-white px-3 py-2 text-sm font-medium text-muted sm:gap-2 sm:px-5 sm:py-3">
      <ImageIcon aria-hidden="true" size={22} strokeWidth={ICON_STROKE} />
      <span>
        실제 화면 캡처 <span className="font-mono">{formatIndex(position + 1)}</span>
      </span>
    </div>
  );
}

/**
 * 프로젝트 썸네일 캐러셀.
 * - 아래 점(n번째 화면 보기) 버튼으로 이동, 화면 설명을 캡션에 표시
 * - 점 버튼에 포커스가 있을 때 좌우 화살표 키로 이동
 * - 터치 스와이프
 * - 처음·마지막 장에서 더 넘어가지 않음 (되감기 없음)
 * - 현재 위치를 스크린 리더에 알림 (aria-live)
 */
export function ThumbnailCarousel({ projectName, index, slides }: ThumbnailCarouselProps) {
  const [current, setCurrent] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const count = slides.length;
  const viewportId = `project-${index}-screens`;
  const slide = slides[current];

  const move = (step: number) =>
    setCurrent((position) => Math.min(Math.max(position + step, 0), count - 1));

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  };

  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    swipeStart.current =
      event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (event: TouchEvent) => {
    const start = swipeStart.current;
    const end = event.changedTouches[0];
    swipeStart.current = null;
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(end.clientY - start.y)) {
      move(dx < 0 ? 1 : -1);
    }
  };

  return (
    <figure
      aria-roledescription="캐러셀"
      aria-label={`${projectName} 주요 화면`}
      onKeyDown={count > 1 ? handleKeyDown : undefined}
    >
      <div
        id={viewportId}
        className="relative grid aspect-video touch-pan-y place-items-center border-b border-rule bg-surface-sunken"
        onTouchStart={count > 1 ? handleTouchStart : undefined}
        onTouchEnd={count > 1 ? handleTouchEnd : undefined}
        onTouchCancel={() => {
          swipeStart.current = null;
        }}
      >
        {slide?.exists ? (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(min-width: 1024px) 840px, 100vw"
            draggable={false}
            className="object-cover"
          />
        ) : (
          <Placeholder position={current} />
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-b border-rule py-1 pr-2 pl-5 text-sm sm:pr-4 sm:pl-7">
        <span aria-hidden="true" className="flex min-w-0 items-center gap-3 py-2">
          <span className="hidden shrink-0 rounded-sm border border-rule bg-white px-2 py-0.5 font-mono text-xs font-medium text-muted sm:inline">
            PROJECT / {formatIndex(index)}
          </span>
          <span className="text-ink-soft">{slide?.caption}</span>
        </span>
        <span className="sr-only" aria-live="polite">
          {count}장 중 {current + 1}번째 화면
        </span>
        {count > 1 && (
          <span className="flex shrink-0 items-center">
            {slides.map((item, position) => (
              <button
                key={item.src}
                type="button"
                aria-label={`${position + 1}번째 화면 보기`}
                aria-current={position === current ? 'true' : undefined}
                aria-controls={viewportId}
                onClick={() => setCurrent(position)}
                className="group grid h-11 w-7 place-items-center rounded-md focus-visible:outline-offset-[-4px]"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 rounded-full transition-all ${position === current ? 'w-5 bg-accent' : 'w-2 bg-subtle group-hover:bg-ink'}`}
                />
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
