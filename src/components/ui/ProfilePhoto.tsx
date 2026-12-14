import Image from 'next/image';
import { portfolio } from '@/data/portfolio';
import { publicFileExists } from '@/lib/public-file';

const sizes = {
  lg: { px: 88, className: 'size-avatar text-lg' },
  sm: { px: 32, className: 'size-8 text-sm' },
} as const;

interface ProfilePhotoProps {
  size: keyof typeof sizes;
  /** 옆에 이름이 함께 보이면 true로 두어 스크린 리더가 이름을 두 번 읽지 않게 한다. */
  decorative?: boolean;
}

/** 프로필 사진. public에 사진이 없으면 이니셜 플레이스홀더를 보여 준다. */
export function ProfilePhoto({ size, decorative = false }: ProfilePhotoProps) {
  const { name, photo } = portfolio.profile;
  const { px, className } = sizes[size];
  const alt = decorative ? '' : `${name} 프로필 사진`;

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full border border-sidebar-line bg-sidebar-avatar font-semibold text-white ${className}`}
    >
      {publicFileExists(photo) ? (
        <Image
          src={photo}
          alt={alt}
          width={px}
          height={px}
          className="size-full object-cover object-[50%_30%]"
        />
      ) : (
        <span role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : alt}>
          <span aria-hidden="true">{name.slice(1)}</span>
        </span>
      )}
    </span>
  );
}
