'use client';

import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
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

/** 이만큼 넘게 가로로 끌면 다음·이전 장으로 넘긴다 */
const SWIPE_THRESHOLD = 40;
/** 이 정도 안에서 누르고 떼면 드래그가 아니라 클릭으로 본다 */
const TAP_SLOP = 6;
/** 처음·마지막 장에서 더 끌 때는 조금만 따라오게 해 끝임을 알린다 */
const EDGE_RESISTANCE = 0.25;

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
 * - 마우스 드래그·터치 스와이프 (Pointer Events). 끄는 동안 화면이 손가락·커서를 따라온다.
 * - 사진 클릭(탭): 오른쪽 절반은 다음 장, 왼쪽 절반은 이전 장
 *   드래그·클릭은 보조 수단이고, 점 버튼으로도 모든 장에 갈 수 있다(WCAG 2.5.7).
 * - 처음·마지막 장에서 더 넘어가지 않음 (되감기 없음)
 * - 현재 위치를 스크린 리더에 알림 (aria-live)
 */
export function ThumbnailCarousel({ projectName, index, slides }: ThumbnailCarouselProps) {
  const [current, setCurrent] = useState(0);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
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

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (count < 2 || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const followDrag = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const atEdge = (dx > 0 && current === 0) || (dx < 0 && current === count - 1);
    setDragX(atEdge ? dx * EDGE_RESISTANCE : dx);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
    setDragX(0);
    if (cancelled) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
      return;
    }
    // 거의 움직이지 않았으면 클릭으로 본다: 오른쪽 절반은 다음 장, 왼쪽 절반은 이전 장
    if (Math.abs(dx) <= TAP_SLOP && Math.abs(dy) <= TAP_SLOP) {
      const { left, width } = event.currentTarget.getBoundingClientRect();
      move(event.clientX - left >= width / 2 ? 1 : -1);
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
        className={`relative aspect-video touch-pan-y overflow-hidden border-b border-rule bg-surface-sunken select-none ${count > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : ''}`}
        onPointerDown={startDrag}
        onPointerMove={followDrag}
        onPointerUp={(event) => endDrag(event)}
        onPointerCancel={(event) => endDrag(event, true)}
      >
        <div
          className={`absolute inset-0 grid place-items-center ${dragging ? '' : 'transition-transform duration-200 ease-out'}`}
          style={{ transform: `translateX(${dragX}px)` }}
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
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-b border-rule py-1 pr-2 pl-5 text-meta sm:pr-4 sm:pl-7">
        <span aria-hidden="true" className="flex min-w-0 items-center gap-3 py-2">
          <span className="hidden shrink-0 rounded-sm border border-rule bg-white px-2 py-0.5 font-mono text-caption font-medium text-muted sm:inline">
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
