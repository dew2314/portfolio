// Pretendard를 사이트에서 실제로 쓰는 글자만 남겨 다시 만든다.
//
// 원본: assets/fonts/PretendardVariable.woff2 (가변 폰트 전체, 약 2MB, pretendard@1.3.9)
// 결과: src/app/fonts/PretendardVariable.woff2 (next/font/local이 불러오는 파일, 약 115KB)
//
// 굵기별 폰트 5개(약 1.3MB)를 받을 때는 모바일 첫 화면이 크게 늦어졌다.
// 가변 폰트 하나에 쓰는 글자만 남기면 요청 1번, 글꼴 교체도 1번으로 끝난다.
// 글자를 모으는 범위: src 아래 .ts/.tsx/.css 파일 전체 + 출력 가능한 ASCII 전체.
// 내용(src/data/portfolio.ts 등)을 고친 뒤에는 이 스크립트를 다시 실행해야 한다.
// `npm run build` 전에 prebuild로 자동 실행된다.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import subsetFont from 'subset-font';

const root = path.resolve(import.meta.dirname, '..');
const sourceDir = path.join(root, 'assets/fonts');
const outputDir = path.join(root, 'src/app/fonts');
const fileName = 'PretendardVariable.woff2';

async function collectText(dir) {
  let text = '';
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) text += await collectText(full);
    else if (/\.(tsx?|css)$/.test(entry.name)) text += await readFile(full, 'utf8');
  }
  return text;
}

let ascii = '';
for (let code = 0x20; code <= 0x7e; code++) ascii += String.fromCharCode(code);

const chars = [...new Set(ascii + (await collectText(path.join(root, 'src'))))]
  .filter((char) => char.codePointAt(0) >= 0x20)
  .sort()
  .join('');

const source = await readFile(path.join(sourceDir, fileName));
const subset = await subsetFont(source, chars, { targetFormat: 'woff2' });
await writeFile(path.join(outputDir, fileName), subset);

const hangul = [...chars].filter((char) => /[가-힣]/.test(char)).length;
console.log(
  `subset-fonts: ${chars.length}자(한글 ${hangul}자), ${Math.round(subset.length / 1024)}KB`,
);
