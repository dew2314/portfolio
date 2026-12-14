import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * public/ 아래 파일이 있는지 빌드(정적 생성) 시점에 확인한다.
 * 서버 컴포넌트에서만 사용한다. 파일이 없으면 플레이스홀더를 렌더링하는 데 쓴다.
 */
export function publicFileExists(src: string): boolean {
  if (!src.startsWith('/')) return false;
  return existsSync(path.join(process.cwd(), 'public', src));
}
