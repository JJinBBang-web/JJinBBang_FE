/**
 * 타이포그래피 토큰 (Figma: ✅ typography)
 *
 * - 키 이름은 Figma 텍스트 스타일 이름을 그대로 사용합니다. (예: KR_Body_14_SB)
 * - 모든 스타일: Pretendard, line-height 150%, letter-spacing -0.6px
 * - 앱은 모바일 기준이므로 Display·Headline 큰 단계는 Figma의 Size(mobile) 값을 씁니다.
 *   (예: KR_Headline_40_B → 모바일 28) PC 값은 `typographyPcFontSize`에 따로 둡니다.
 */
import type { TextStyle } from 'react-native';

const FONT_FAMILY = 'PretendardVariable';
const LINE_HEIGHT_RATIO = 1.5;
const LETTER_SPACING = -0.6;

const fontWeight = {
  regular: '400',
  semibold: '600',
  bold: '700',
} as const;

type TypographyStyle = Pick<
  TextStyle,
  'fontFamily' | 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'
>;

const createStyle = (fontSize: number, weight: keyof typeof fontWeight): TypographyStyle => ({
  fontFamily: FONT_FAMILY,
  fontSize,
  fontWeight: fontWeight[weight],
  lineHeight: fontSize * LINE_HEIGHT_RATIO,
  letterSpacing: LETTER_SPACING,
});

export const typography = {
  // Display: 배너 등 마케팅 용도
  KR_Display3_60_B: createStyle(44, 'bold'),
  KR_Display2_44_B: createStyle(32, 'bold'),
  KR_Display1_36_B: createStyle(28, 'bold'),

  // Headline: 페이지·모듈 타이틀
  KR_Headline_40_B: createStyle(28, 'bold'),
  KR_Headline_32_B: createStyle(24, 'bold'),
  KR_Headline_24_B: createStyle(22, 'bold'),
  KR_Headline_20_B: createStyle(20, 'bold'),
  KR_Headline_18_B: createStyle(18, 'bold'),
  KR_Headline_16_B: createStyle(16, 'bold'),

  // Body: 본문·기본 콘텐츠
  KR_Body_18_SB: createStyle(18, 'semibold'),
  KR_Body_16_SB: createStyle(16, 'semibold'),
  KR_Body_14_SB: createStyle(14, 'semibold'),
  KR_Body_12_SB: createStyle(12, 'semibold'),
  KR_Body_10_SB: createStyle(10, 'semibold'),
  KR_Body_18_R: createStyle(18, 'regular'),
  KR_Body_16_R: createStyle(16, 'regular'),
  KR_Body_14_R: createStyle(14, 'regular'),
  KR_Body_12_R: createStyle(12, 'regular'),
  KR_Body_10_R: createStyle(10, 'regular'),
} as const;

export type TypographyName = keyof typeof typography;

/** Display·Headline 큰 단계의 PC(태블릿 이상) 폰트 크기 */
export const typographyPcFontSize: Partial<Record<TypographyName, number>> = {
  KR_Display3_60_B: 60,
  KR_Display2_44_B: 44,
  KR_Display1_36_B: 36,
  KR_Headline_40_B: 40,
  KR_Headline_32_B: 32,
  KR_Headline_24_B: 24,
};
