import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { formatIndex } from '@/components/layout/sections';
import { ICON_STROKE } from '@/components/ui/icon';

export interface Slide {
  src: string;
  alt: string;
  /** public에 파일이 있는지 (서버에서 확인) */
  exists: boolean;
}

interface ThumbnailCarouselProps {
  projectName: string;
  /** 프로젝트 순번 (1부터) */
  index: number;
  slides: Slide[];
}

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
 * 6단계: 첫 장만 정적으로 보여 준다. 이전·다음 버튼, 점 표시, 키보드 조작은 7단계에서 붙인다.
 */
export function ThumbnailCarousel({ projectName, index, slides }: ThumbnailCarouselProps) {
  const current = 0;
  const slide = slides[current];
  return (
    <figure aria-label={`${projectName} 주요 화면`}>
      <div className="relative grid aspect-video place-items-center border-b border-rule bg-surface-sunken [background-image:radial-gradient(var(--color-rule-strong)_1px,transparent_1px)] [background-size:20px_20px]">
        {slide?.exists ? (
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(min-width: 1024px) 840px, 100vw"
            className="object-contain"
          />
        ) : (
          <Placeholder position={current} />
        )}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 rounded-sm border border-rule bg-white px-2 py-0.5 font-mono text-xs font-medium text-muted sm:top-5 sm:left-5"
        >
          PROJECT / {formatIndex(index)}
        </span>
      </div>
      <figcaption className="flex min-h-11 items-center border-b border-rule px-5 text-sm text-muted sm:px-7">
        주요 화면
      </figcaption>
    </figure>
  );
}
