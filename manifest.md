# 찐빵(JJinBBang) 프로젝트 매니페스트 (Feature Manifest)

**목적**: 중복 개발 원천 차단 및 지역 기능의 공용(`Feature`/`Shared`) 승격 관리
새로운 파일을 생성하거나 로직을 짜기 전, 반드시 여기서 동일/유사 역할이 존재하는지 시맨틱하게 검색하십시오.

---

## 🏗️ 범용 UI 컴포넌트 (Shared UI)
> 도메인(비즈니스 로직)에 종속되지 않은 순수 재사용 UI 요소들입니다. (`src/shared/components`, `src/assets/icons`)

| 구분 | 이름 | 파일 경로 | 역할 및 설명 (어떤 문제를 해결하는가) |
| :--- | :--- | :--- | :--- |
| **Asset** | Tab Icons | `src/assets/icons/tabs/` | 하단 내비게이션 탭 아이콘 5개 (currentColor, on/off 색은 TabItem에서 지정) |
| **Asset** | System Icons | `src/assets/icons/system/` | 피그마 시스템 아이콘 418개(학교 로고 제외). `scripts/generate-icons.js`로 생성 (단색은 currentColor) |
| **Asset** | School Logos | `src/assets/images/shared/school/` | 학교 로고 10개 PNG(32pt, @2x·@3x) |
| **Component** | Icon | `src/shared/components/Icon.tsx` | 아이콘 키로 시스템 아이콘·학교 로고 렌더. 레지스트리는 `iconRegistry.ts`(자동 생성), 학교 로고는 `schoolLogo.ts` |
| **Component** | Button | `src/shared/components/Button.tsx` | 디자인시스템 공통 버튼. size(xlarge/large/medium/small) · type(primary/secondary/primary-line/outline/destructive-primary/destructive-secondary/kakao) · state(default/hover/pressed/disabled) |
| **Component** | BottomCTA | `src/shared/components/BottomCTA.tsx` | 화면 하단 고정 버튼 영역. layout(single/horizontal/vertical) · primary · secondary · safeArea |
| **Component** | Dialog | `src/shared/components/Dialog.tsx` | 화면 중앙 팝업(딤 포함). layout(horizontal/vertical) · title · body · primary · secondary |
| **Component** | Toast | `src/shared/components/Toast.tsx` | 짧은 안내 메시지. type(success/error/information/warning) · message. 위치와 시간은 화면에서 정함 |
| **Component** | PaginationDot | `src/shared/components/PaginationDot.tsx` | 점 페이지 표시(최대 5개). total · current |
| **Component** | PaginationNumber | `src/shared/components/PaginationNumber.tsx` | 숫자 페이지 버튼 하나. type(number/pre/next/double_pre/double_next) · state(selected/default) |
| **Component** | NumberIndicator | `src/shared/components/NumberIndicator.tsx` | 이미지 위 "1/10" 표시. current · total · onPress |
| **Component** | CategoryTag | `src/shared/components/CategoryTag.tsx` | 콘텐츠 카테고리 태그. category(tip/realEstate/life/campus) · surface(category/white) |

---

## 🧩 도메인 공용 기능 (Features)
> 두 개 이상의 화면에서 공유되는 비즈니스 로직 및 도메인 UI입니다. (`src/features/`)

| 도메인 | 종류(Component/Hook/Store) | 이름 | 파일 경로 | 역할 및 설명 |
| :--- | :--- | :--- | :--- | :--- |
| **Navigation** | Component | BottomNavigation | `src/features/tabs/components/BottomNavigation.tsx` | 하단 고정 탭 바 (Figma Bottom navigation, active). `app/(tabs)/_layout.tsx`의 tabBar로 사용 |
| **Navigation** | Component | TabItem | `src/features/tabs/components/TabItem.tsx` | 하단 내비게이션 탭 하나 (Figma tab item, tab · state=on/off) |

---

## 📍 지역 자산 기반 (Screen Local Assets) - [승격 대기열]
> 현재 `src/screens` (단일 화면) 내부에 종속되어 있으나, 응집도가 높아 향후 다른 화면에서 재사용(Feature/Shared 승격)될 여지가 높은 핵심 지역 로직들입니다. 타 화면에서 접근 시 즉각 승격시켜야 합니다.

| 소속 화면 | 종류 | 이름 | 파일 경로 | 역할 및 설계 의도 |
| :--- | :--- | :--- | :--- | :--- |
| **Main** | Screen | MainScreen | `src/screens/Main/MainScreen.tsx` | 홈 탭 진입 화면 ([상세](./src/screens/Main/README.md)) |
| **HeartList** | Screen | HeartListScreen | `src/screens/HeartList/HeartListScreen.tsx` | 관심 목록 탭 진입 화면 ([상세](./src/screens/HeartList/README.md)) |
| **Review** | Screen | ReviewScreen | `src/screens/Review/ReviewScreen.tsx` | 리뷰 탭 진입 화면 ([상세](./src/screens/Review/README.md)) |
| **Content** | Screen | ContentScreen | `src/screens/Content/ContentScreen.tsx` | 콘텐츠 탭 진입 화면 ([상세](./src/screens/Content/README.md)) |
| **MyPage** | Screen | MyPageScreen | `src/screens/MyPage/MyPageScreen.tsx` | MY 탭 진입 화면 ([상세](./src/screens/MyPage/README.md)) |

---

## 🧠 전역 상수 및 상태 (Global State & Tokens)
> 디자인 시스템 및 앱 전체 범위를 커버하는 데이터입니다. (`src/constants`, `src/shared/store`)

| 구분 | 이름 | 파일 경로 | 역할 및 설명 |
| :--- | :--- | :--- | :--- |
| **Constant** | Colors | `src/constants/colors.ts` | `palette`(원본 팔레트) · `color`(용도 토큰, 화면 코드는 이것만 사용) · `buttonColor`/`kakaoColor`(컴포넌트 토큰) · `colors`(v1 레거시) |
| **Constant** | Typography | `src/constants/typography.ts` | Figma 텍스트 스타일(KR_Display/Headline/Body) 그대로의 텍스트 스타일 토큰 |
| **Constant** | Radius | `src/constants/radius.ts` | radius02 ~ radius20, max |
| **Constant** | Spacing | `src/constants/spacing.ts` | spacing02 ~ spacing48 (4·8 배수) |
| **Constant** | Shadows | `src/constants/shadows.ts` | header · dock · flat · raised · float · fab · sheet (boxShadow) |
| **Constant** | Grid | `src/constants/grid.ts` | mobile(375, 4col) · tablet(768, 8col) · desktop(1920, 12col), 마진·거터 16 |
| **Constant** | Fonts | `src/constants/fonts.ts` | v1 폰트 사이즈 정의 (레거시, 신규 코드는 Typography 사용) |
| **Constant** | Config | `src/constants/index.ts` | 전역 상수 통합 Export |
| **Config** | Tailwind | `tailwind.config.ts` | NativeWind 테마. 색·여백·모서리·글자 클래스를 src/constants 토큰에서 생성 (`bg-surface-primary`, `p-16`, `rounded-10`, `typo-KR_Body_14_SB`) |
| **Style** | Global CSS | `src/styles/global.css` | Tailwind 진입 CSS. `app/_layout.tsx`에서 import |

---

## 📝 관리 준수 사항
1. **검색 우선 주의**: 컴포넌트/훅/스토어를 만들기 전 반드시 이 문서를 확인합니다.
2. **역함수 방어 (No Reverse Import)**: `Screens` 내부의 모듈을 다른 화면이 필요로 하게 되면 직접 `import` 해선 안 됩니다. 즉시 해당 모듈을 `Features` 단으로 파일 위치를 이동(승격)시키고 이 문서에 등록해야 합니다.
