'use client';

import { useEffect, useState } from 'react';

interface ScrollSpyOptions {
  /**
   * 섹션이 "현재"로 잡히는 띠. 화면 위 15%~45% 사이에 걸친 섹션 중 가장 위 섹션이 현재 섹션이다.
   * 위쪽 15%는 고정 헤더(모바일 64px)를 피하기 위한 여백이다.
   */
  rootMargin?: string;
  /**
   * 페이지 끝을 알리는 요소(푸터). 이 요소가 화면에 들어오면 마지막 섹션을 현재로 본다.
   * 마지막 섹션이 짧아 띠까지 올라오지 못해도 목차 끝이 표시되게 하기 위함이다.
   * (끝까지 내려도 소수점 픽셀 차이로 100% 보이지 않을 수 있어 일부만 보여도 인정한다.)
   */
  endSelector?: string;
}

/**
 * IntersectionObserver로 지금 보고 있는 섹션 id를 돌려준다.
 * 띠에 걸친 섹션이 하나도 없을 때(섹션 사이 여백)는 직전 값을 유지한다.
 * 서버 렌더링과 첫 렌더에서는 null이다.
 */
export function useScrollSpy(
  ids: readonly string[],
  { rootMargin = '-15% 0px -55% 0px', endSelector }: ScrollSpyOptions = {},
): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (sections.length === 0) return;

    const inBand = new Set<string>();
    let atEnd = false;

    const update = () => {
      const next = atEnd ? ids[ids.length - 1] : ids.find((id) => inBand.has(id));
      if (next) setActive(next);
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        update();
      },
      { rootMargin },
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const end = endSelector ? document.querySelector(endSelector) : null;
    const endObserver = end
      ? new IntersectionObserver(([entry]) => {
          atEnd = entry?.isIntersecting ?? false;
          update();
        })
      : null;
    if (end) endObserver?.observe(end);

    return () => {
      sectionObserver.disconnect();
      endObserver?.disconnect();
    };
  }, [ids, rootMargin, endSelector]);

  return active;
}
