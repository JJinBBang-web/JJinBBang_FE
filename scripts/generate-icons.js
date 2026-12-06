/**
 * generate-icons.js
 *
 * 피그마에서 내보낸 시스템 아이콘 SVG를 프로젝트 규칙에 맞게 정리하고,
 * Icon 컴포넌트가 쓰는 레지스트리(iconRegistry.ts)를 생성합니다.
 *
 * 사용법: node scripts/generate-icons.js <피그마에서 내보낸 SVG 폴더>
 *
 * 1. 파일명(피그마 variant 이름, 예: "name=chevron, direction=up, weight=regular, size=24.svg")을
 *    아이콘 키(예: "chevron-up-24")로 바꿔 src/assets/icons/system/ 에 저장합니다.
 * 2. 단색 아이콘의 기본색(#222222)을 currentColor로 바꿔 color prop으로 색을 바꿀 수 있게 합니다.
 *    (학교 로고, 브랜드 컬러, sns 컬러 아이콘은 원본 색 유지)
 * 3. src/shared/components/iconRegistry.ts 를 다시 생성합니다.
 *
 * 학교 로고(school=...)는 SVG 안에 그림이 들어 있어 용량이 커서 PNG로 따로 관리합니다.
 * (src/assets/images/shared/school/, src/shared/components/schoolLogo.ts) 이 스크립트는 건너뜁니다.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'src/assets/icons/system');
const REGISTRY_PATH = path.join(ROOT_DIR, 'src/shared/components/iconRegistry.ts');
const BASE_COLOR = /#222222/gi;

const SCHOOL_CODE = {
  경상국립대: 'gnu',
  부산대: 'pnu',
  경북대: 'knu',
  전남대: 'jnu',
  전북대: 'jbnu',
  충남대: 'cnu',
  충북대: 'cbnu',
  강원대: 'kangwon',
  제주대: 'jejunu',
  서울대: 'snu',
};

/** "name=chevron, direction=up" → { name: 'chevron', direction: 'up' } */
const parseVariant = (fileName) =>
  Object.fromEntries(
    path
      .basename(fileName, '.svg')
      .normalize('NFC')
      .split(',')
      .map((part) => part.trim().split('='))
      .filter((pair) => pair.length === 2)
      .map(([key, value]) => [key.trim(), value.trim()]),
  );

/** variant → { key, isColored } */
const toIconKey = (variant) => {
  if (variant.school) {
    if (!SCHOOL_CODE[variant.school]) throw new Error(`알 수 없는 학교: ${variant.school}`);
    return { key: null, reason: `학교 로고는 PNG 사용 (school-${SCHOOL_CODE[variant.school]})` };
  }
  if (variant.sns) {
    return { key: `sns-${variant.sns}-${variant.color}`, isColored: variant.color === 'color' };
  }
  if (variant.name && variant.direction) {
    const weight = variant.weight === 'thick' ? '-thick' : '';
    return { key: `${variant.name}-${variant.direction}${weight}-${variant.size}`, isColored: false };
  }
  if (variant.name) {
    const type = variant.type && variant.type !== 'default' ? `-${variant.type}` : '';
    return { key: `${variant.name}${type}`, isColored: variant.type === 'color' };
  }
  if (variant.type === 'on' || variant.type === 'off') {
    return { key: `input-${variant.type}`, isColored: false };
  }
  return null;
};

/** "chevron-up-thick-24" → "IcChevronUpThick24" */
const toIdentifier = (key) =>
  'Ic' +
  key
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

const main = () => {
  const srcDir = process.argv[2];
  if (!srcDir || !fs.existsSync(srcDir)) {
    console.error('사용법: node scripts/generate-icons.js <피그마에서 내보낸 SVG 폴더>');
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const icons = new Map();
  const skipped = [];

  fs.readdirSync(srcDir)
    .filter((file) => file.toLowerCase().endsWith('.svg'))
    .sort()
    .forEach((file) => {
      const result = toIconKey(parseVariant(file));
      if (!result || !result.key) {
        if (!result) skipped.push(file);
        return;
      }
      if (icons.has(result.key)) {
        skipped.push(`${file} (중복: ${result.key})`);
        return;
      }
      let svg = fs.readFileSync(path.join(srcDir, file), 'utf8');
      if (!result.isColored) svg = svg.replace(BASE_COLOR, 'currentColor');
      fs.writeFileSync(path.join(OUT_DIR, `${result.key}.svg`), svg);
      icons.set(result.key, toIdentifier(result.key));
    });

  const keys = [...icons.keys()].sort();
  const lines = [
    '/**',
    ' * 시스템 아이콘 레지스트리 (자동 생성 파일, 직접 수정하지 마세요)',
    ' *',
    ' * 생성: node scripts/generate-icons.js <피그마에서 내보낸 SVG 폴더>',
    ' * 원본: Figma 찐빵 ver.2 · Design system/To-be · ✅ Icon · system icon',
    ' */',
    ...keys
      .map((key) => ({ key, source: `@/assets/icons/system/${key}.svg` }))
      .sort((a, b) => (a.source.toLowerCase() < b.source.toLowerCase() ? -1 : 1))
      .map(({ key, source }) => `import ${icons.get(key)} from '${source}';`),
    '',
    'export const ICON_REGISTRY = {',
    ...keys.map((key) => `  '${key}': ${icons.get(key)},`),
    '} as const;',
    '',
    'export type IconName = keyof typeof ICON_REGISTRY;',
    '',
  ];
  fs.writeFileSync(REGISTRY_PATH, lines.join('\n'));

  console.log(`✅ 아이콘 ${keys.length}개 생성 → ${path.relative(ROOT_DIR, OUT_DIR)}`);
  if (skipped.length) {
    console.log(`⚠️  건너뛴 파일 ${skipped.length}개:`);
    skipped.forEach((file) => console.log(`   - ${file}`));
  }
};

main();
