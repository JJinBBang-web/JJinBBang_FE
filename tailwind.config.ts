/**
 * Tailwind(NativeWind) 설정
 *
 * 값은 모두 src/constants 디자인 토큰에서 가져옵니다. 이 파일에 hex나 숫자를 직접 적지 않습니다.
 * - 색: `color` 용도 토큰 + `button`, `kakao` (기본 Tailwind 색 팔레트는 쓰지 않습니다)
 * - 여백: spacing 토큰 → `p-16`, `gap-4` (숫자 = px)
 * - 모서리: radius 토큰 → `rounded-10`, `rounded-full`
 * - 글자: typography 토큰 → `typo-KR_Body_14_SB` 한 클래스로 크기·굵기·행간·자간·폰트를 모두 적용
 */
import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

import { buttonColor, color, kakaoColor } from './src/constants/colors';
import { radius } from './src/constants/radius';
import { spacing } from './src/constants/spacing';
import { typography } from './src/constants/typography';

const px = (value: number) => `${value}px`;

/** spacing02 → '2': '2px' */
const spacingScale = Object.fromEntries(
  Object.entries(spacing).map(([key, value]) => [String(Number(key.replace('spacing', ''))), px(value)]),
);

/** radius02 → '2': '2px', max → 'full' */
const radiusScale = Object.fromEntries(
  Object.entries(radius).map(([key, value]) => [
    key === 'max' ? 'full' : String(Number(key.replace('radius', ''))),
    px(value),
  ]),
);

/** KR_Body_14_SB → .typo-KR_Body_14_SB */
const typographyUtilities: Record<string, Record<string, string>> = Object.fromEntries(
  Object.entries(typography).map(([name, style]) => [
    `.typo-${name}`,
    {
      fontFamily: String(style.fontFamily),
      fontSize: px(Number(style.fontSize)),
      fontWeight: String(style.fontWeight),
      lineHeight: px(Number(style.lineHeight)),
      letterSpacing: px(Number(style.letterSpacing)),
    },
  ]),
);

const config: Config = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  // 웹에서 시스템 색 모드를 바꿀 때 NativeWind가 'media' 모드면 에러가 나서 class 모드로 둡니다.
  // (다크 모드 디자인은 아직 없으므로 dark: 클래스는 쓰지 않습니다.)
  darkMode: 'class',
  // nativewind/preset은 타입 선언이 없어 require로 불러옵니다.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  presets: [require('nativewind/preset')],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      ...color,
      button: buttonColor,
      kakao: kakaoColor,
    },
    spacing: { 0: '0px', px: '1px', ...spacingScale },
    borderRadius: { none: '0px', ...radiusScale },
    fontFamily: { pretendard: [String(typography.KR_Body_14_R.fontFamily)] },
    extend: {},
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities(typographyUtilities);
    }),
  ],
};

// Tailwind는 설정 파일의 default export만 읽습니다.
// eslint-disable-next-line import/no-default-export
export default config;
