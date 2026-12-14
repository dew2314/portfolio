'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ICON_STROKE } from '@/components/ui/icon';

const DESKTOP_QUERY = '(min-width: 1024px)';
const iconButton =
  'grid size-11 place-items-center rounded-md transition-colors hover:bg-sidebar-hover';

interface MobileMenuProps {
  name: string;
  /** 메뉴 안에 보여 줄 목차와 링크 (서버 컴포넌트) */
  children: ReactNode;
}

/**
 * 모바일 전체 화면 목차.
 * 네이티브 <dialog>의 showModal()을 써서 다음을 브라우저 기본 동작으로 얻는다.
 * - 바깥 콘텐츠 비활성화(포커스가 메뉴 밖으로 나가지 않음)
 * - Esc로 닫기
 * 닫을 때는 햄버거 버튼으로 포커스를 직접 돌려준다(Safari는 클릭한 버튼에 포커스를 주지 않아
 * 네이티브 복귀만으로는 부족하다). 목차 링크로 닫을 때는 이동한 섹션 쪽으로 포커스가 가도록 둔다.
 * 배경 스크롤 잠금은 globals.css의 html:has(dialog[open])에서 처리한다.
 */
export function MobileMenu({ name, children }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closedByLinkRef = useRef(false);
  const [open, setOpen] = useState(false);

  // 메뉴가 열린 채로 데스크톱 너비가 되면 닫는다.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };

  const closeMenu = () => dialogRef.current?.close();

  // 목차 링크를 누르면 메뉴를 닫고 해당 섹션으로 이동한다.
  const closeOnLink = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
      closedByLinkRef.current = true;
      closeMenu();
    }
  };

  const handleClose = () => {
    setOpen(false);
    if (closedByLinkRef.current) {
      closedByLinkRef.current = false;
      return;
    }
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="목차 열기"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={openMenu}
        className={iconButton}
      >
        <Menu aria-hidden="true" size={24} strokeWidth={ICON_STROKE} />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        onClose={handleClose}
        onClick={closeOnLink}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-sidebar p-0 text-white backdrop:bg-sidebar"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-header shrink-0 items-center justify-between border-b border-sidebar-line px-5">
            <h2 id="mobile-menu-title" className="text-lg font-bold tracking-tight">
              {name}
              <span className="ml-2 text-sm font-medium text-sidebar-fg-muted">목차</span>
            </h2>
            <button type="button" aria-label="목차 닫기" onClick={closeMenu} className={iconButton}>
              <X aria-hidden="true" size={24} strokeWidth={ICON_STROKE} />
            </button>
          </div>
          <div className="flex flex-1 flex-col px-5 py-7">{children}</div>
        </div>
      </dialog>
    </>
  );
}
