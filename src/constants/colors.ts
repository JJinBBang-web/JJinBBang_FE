/**
 * 컬러 토큰 (Figma: 찐빵 ver.2 · Design system/To-be · ✅ color)
 *
 * - `palette`: 원본 팔레트. 화면 코드에서 직접 쓰지 않습니다.
 * - `color`: 용도 토큰. 화면 코드는 이 토큰만 사용합니다.
 * - `buttonColor`, `kakaoColor`: 컴포넌트 전용 토큰 (Button 내부에서만 사용).
 * - `colors`: v1 레거시 값. 신규 코드에서는 사용하지 않습니다.
 */

export const palette = {
  keycolor: {
    50: '#fff4f1',
    100: '#ffe7df',
    150: '#ffd7ca',
    200: '#fec8b6',
    300: '#ffad92',
    400: '#fe9470',
    500: '#fb7f54',
    600: '#f76f40',
    700: '#f56632',
    800: '#c54307',
    900: '#932f03',
  },
  subcolor: {
    50: '#dff1f2',
    100: '#afdddd',
    150: '#97d3d3',
    200: '#7ac8c7',
    300: '#41b2b0',
    400: '#00a19e',
    500: '#00908c',
    600: '#00847e',
    700: '#00746e',
    800: '#00645e',
    900: '#004841',
  },
  gray: {
    25: '#fafbfc',
    50: '#f5f7f9',
    100: '#e7ebee',
    150: '#dbdee1',
    200: '#ced1d4',
    300: '#b5b8bb',
    400: '#9c9fa1',
    500: '#838689',
    600: '#6a6d70',
    700: '#515458',
    800: '#383b3e',
    900: '#222222',
    white: '#ffffff',
    black: '#000000',
  },
  error: {
    50: '#fff5f4',
    100: '#ffebe9',
    150: '#ffdbd7',
    200: '#fec8c2',
    300: '#fba39a',
    400: '#ed756c',
    500: '#d62c2f',
    600: '#bf1720',
    700: '#a60115',
    800: '#85020f',
    900: '#630008',
  },
  success: {
    50: '#f6fef9',
    100: '#e3fdee',
    150: '#d0fbe3',
    200: '#bdfad7',
    300: '#97f6c1',
    400: '#72f3aa',
    500: '#4cf093',
    600: '#26ed7c',
    700: '#12d968',
    800: '#0fb356',
    900: '#0c8d44',
  },
  information: {
    50: '#f4f9ff',
    100: '#ebf5ff',
    150: '#d3e7fe',
    200: '#bcdbff',
    300: '#98c8ff',
    400: '#6bb1fe',
    500: '#3798fa',
    600: '#2383e0',
    700: '#046cc3',
    800: '#03569c',
    900: '#003e74',
  },
  warning: {
    50: '#fffae8',
    100: '#fff4d3',
    150: '#feecb8',
    200: '#fee29a',
    300: '#fed36d',
    400: '#fcc53f',
    500: '#fbbc1f',
    600: '#e6a313',
    700: '#c68206',
    800: '#a06108',
    900: '#744207',
  },
  favorite: {
    500: '#ff4967',
  },
  positive: {
    50: '#ecf4ff',
    500: '#4492ff',
  },
  negative: {
    50: '#ffedf0',
    500: '#ff4967',
  },
  /** 콘텐츠 카테고리 (Figma 변수 `color/category/*`) */
  category: {
    tip: { 50: '#fff3ed' },
    realEstate: { 50: '#ecf4ff', 500: '#4492ff' },
    life: { 50: '#e9f7ef', 500: '#2e9e5b' },
    school: { 50: '#f1edff', 500: '#6e56cf' },
  },
  neutral: {
    black90: 'rgba(0, 0, 0, 0.9)',
    black80: 'rgba(0, 0, 0, 0.8)',
    black70: 'rgba(0, 0, 0, 0.7)',
    black60: 'rgba(0, 0, 0, 0.6)',
    black50: 'rgba(0, 0, 0, 0.5)',
    black40: 'rgba(0, 0, 0, 0.4)',
    black30: 'rgba(0, 0, 0, 0.3)',
    black20: 'rgba(0, 0, 0, 0.2)',
    black10: 'rgba(0, 0, 0, 0.1)',
    black08: 'rgba(0, 0, 0, 0.08)',
    black06: 'rgba(0, 0, 0, 0.06)',
    black04: 'rgba(0, 0, 0, 0.04)',
    black02: 'rgba(0, 0, 0, 0.02)',
    black0: 'rgba(0, 0, 0, 0)',
    white100: '#ffffff',
    white75: 'rgba(255, 255, 255, 0.75)',
    white50: 'rgba(255, 255, 255, 0.5)',
    white25: 'rgba(255, 255, 255, 0.25)',
    white10: 'rgba(255, 255, 255, 0.1)',
    white0: 'rgba(255, 255, 255, 0)',
  },
} as const;

export const color = {
  background: {
    white: palette.gray.white, // 기본 화면 배경
    graySubtler: palette.gray[50], // 연한 회색 영역 배경
    graySubtle: palette.gray[100], // 구분 영역·예시 상자 배경
    inverse: palette.gray[900], // 어두운 반전 배경
    bgDim: palette.neutral.black70, // 모달·바텀시트 뒤 딤
  },
  surface: {
    white: palette.gray.white, // 카드·버튼의 흰 면
    black: palette.gray.black,
    primarySubtle: palette.keycolor[100], // 연한 주황 면 (배지 등)
    primarySubtler: palette.keycolor[50], // 더 연한 주황 면 (필터 active)
    secondarySubtle: palette.subcolor[100],
    dangerSubtle: palette.error[100], // 오류 안내 배경
    successSubtle: palette.success[100], // 성공 안내 배경
    informationSubtle: palette.information[100], // 정보 안내 배경
    warningSubtle: palette.warning[100], // 주의 안내 배경
    positive: palette.positive[500], // 좋은 평가 면
    positiveSubtle: palette.positive[50], // 좋은 평가 연한 면
    negative: palette.negative[500], // 나쁜 평가 면
    negativeSubtle: palette.negative[50], // 나쁜 평가 연한 면
    categoryTipSubtle: palette.category.tip[50], // 콘텐츠 카테고리: 꿀팁
    categoryRealEstateSubtle: palette.category.realEstate[50], // 콘텐츠 카테고리: 부동산
    categoryLifeSubtle: palette.category.life[50], // 콘텐츠 카테고리: 생활
    categorySchoolSubtle: palette.category.school[50], // 콘텐츠 카테고리: 학교생활
    graySubtlest: palette.gray[25],
    graySubtle: palette.gray[100],
    primary: palette.keycolor[700], // 주황 면 (CTA)
    disabled: palette.gray[150], // 비활성 면
    inactive: palette.gray[200], // 꺼진 면
    overlayStrong: palette.neutral.black90, // 진한 반투명 검정 면 (지도·리뷰 전환 버튼)
    overlayMedium: palette.neutral.black60, // 사진 위 중간 반투명 검정 면 (사진 +N 표시)
    overlay: palette.neutral.black40, // 지도·사진 위 반투명 검정 면 (마커 건물명)
    overlaySubtle: palette.neutral.black20, // 사진 위 옅은 반투명 검정 면 (사진 장수 표시)
    whiteOverlay: palette.neutral.white75, // 사진 위 반투명 흰 면 (카테고리 태그)
    whiteOverlaySubtle: palette.neutral.white50, // 사진 위 옅은 반투명 흰 면 (꺼진 페이지 점)
  },
  text: {
    '01': palette.gray[900], // 제목·본문
    '02': palette.gray[700], // 보조 본문
    '03': palette.gray[500], // 설명·캡션
    '04': palette.gray[300], // 비활성·흐린 글자
    white: palette.gray.white, // 어두운 면 위 글자
    whiteSubtle: palette.neutral.white75, // 어두운 면 위 보조 글자
    primary: palette.keycolor[700], // 강조·선택 글자
    secondary: palette.subcolor[400],
    danger: palette.error[500],
    success: palette.success[800],
    information: palette.information[800],
    warning: palette.warning[800],
    positive: palette.positive[500],
    negative: palette.negative[500],
    categoryTip: palette.keycolor[800],
    categoryRealEstate: palette.category.realEstate[500],
    categoryLife: palette.category.life[500],
    categorySchool: palette.category.school[500],
  },
  border: {
    primary: palette.keycolor[700],
    secondary: palette.subcolor[400],
    disabled: palette.gray[150],
    inactive3: palette.gray[200],
    grayDark: palette.gray[300],
    danger: palette.error[500],
    success: palette.success[800],
    information: palette.information[800],
  },
  /** Figma 변수명은 `devider` (오타) */
  divider: {
    '01': palette.gray[50],
    '02': palette.gray[100],
  },
  icon: {
    icDefault: palette.gray[900],
    icGrayDark: palette.gray[700],
    icGray: palette.gray[500],
    icGrayLight: palette.gray[300],
    icWhite: palette.gray.white,
    icPrimary: palette.keycolor[700],
    icDisabled: palette.gray[150],
    icError: palette.error[500],
    icInformation: palette.information[800],
    icSuccess: palette.success[800],
    icWarning: palette.warning[500],
    favoriteOn: palette.favorite[500],
    favoriteOff: palette.gray.white,
    favoriteOffSubtle: palette.gray[500],
    favoriteOffOverlay: palette.neutral.black30, // 사진 위 꺼진 찜의 안쪽 면
  },
} as const;

/** Button 컴포넌트 전용 토큰 (Figma 변수 `button/*`) */
export const buttonColor = {
  primaryFill: palette.keycolor[700],
  primaryHover: palette.keycolor[800],
  primaryPressed: palette.keycolor[900],
  secondaryFill: palette.gray[100],
  secondaryHover: palette.gray[150],
  secondaryPressed: palette.gray[200],
  primaryLineForeground: palette.gray.white,
  primaryLineDefault: palette.keycolor[700],
  primaryLineHover: palette.keycolor[800],
  primaryLineBorderPressed: palette.keycolor[900],
  destructivePrimaryDefault: palette.gray[100],
  destructivePrimaryHover: palette.gray[150],
  destructivePrimaryPressed: palette.gray[200],
  destructiveSecondaryDefault: palette.error[500],
  destructiveSecondaryHover: palette.error[600],
  destructiveSecondaryPressed: palette.error[700],
} as const;

/** 카카오 로그인 브랜드 가이드 토큰 (Figma 변수 `kakao/login/*`) */
export const kakaoColor = {
  container: '#fee500',
  containerHover: '#f7dd00',
  containerPressed: '#edd500',
  label: 'rgba(0, 0, 0, 0.85)',
} as const;

/**
 * @deprecated v1 레거시 컬러. 신규 코드는 `color` 용도 토큰을 사용하세요.
 */
export const colors = {
  // Main
  white: '#ffffff',
  primary: '#f46940',
  primary80: 'rgba(244, 105, 64, 0.8)',
  yellow: '#feb70c',

  // Pink
  pink: '#ff4967',
  pink30: 'rgba(255, 73, 103, 0.3)',

  // Blue
  blue: '#4492ff',
  blue40: '#d6e7ff',
  blue10: '#ecf4ff',

  // Black scale (bk)
  indicator: '#171717',
  black: '#171717',
  black30: 'rgba(0, 0, 0, 0.3)',
  black100: '#404653',
  black80: '#666b75',
  black40: '#b2b5ba',
  black30Solid: '#cfd4d8',
  black10: '#eaeef2',

  // Gray
  grayWhite: '#f4f6fa',
  gray10: '#f3f5f9',

  // Legacy aliases (for compatibility)
  salmon: '#fff5e9',
  background: '#f4f6fa',
  popup: '#cfd4d8',
  unactiveBtn: '#f3f5f9',
  selected: '#fff7f4',
  gray80: '#666b75',
  gray60: '#b2b5ba',
  gray40: '#b2b5ba',
  gray20: '#cfd4d8',
} as const;