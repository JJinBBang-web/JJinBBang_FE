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
| **Component** | Chip | `src/shared/components/Chip.tsx` | 칩(Figma chip). size(small/medium/large) · shape(circle/square) · chipStyle(line/fill, Figma `style`) · state(default/selected/disabled) · leftIcon/rightIcon. Choice·Input·Filter chip을 모두 이 컴포넌트로(쓰임에 따라 role만 다르게). 여러 개는 ChipGroup으로 |
| **Component** | ChipGroup | `src/shared/components/ChipGroup.tsx` | 칩 여러 개를 놓는 줄(Figma chip guide). 칩 간격 6 · 좌우 여백 16 포함. layout: scroll(한 줄형, 넘치면 가로 스크롤, 기본) / wrap(두 줄 이상). 선택·아이콘은 각 Chip이 정함 |
| **Component** | Filter | `src/shared/components/Filter.tsx` | 필터 버튼(Figma filter). type(dropdown 글자+화살표 / chip 바텀시트 옵션 / icon 깔때기) · size(small 32 / medium 36) · state(default / active 눌림·시트 열림 / selected 조건 적용). 누르는 동안 자동 active. 필터 바 간격은 쓰는 쪽에서(Figma 예시 8) |
| **Component** | Slider | `src/shared/components/Slider.tsx` | 값 범위를 끌어서 정하는 슬라이더(Figma priceRangeSlider). type(range 두 손잡이 `[최소,최대]` / single 한 손잡이 숫자) · state(default / dragging, 끄는 동안 자동). min·max·step · valueText(위쪽 값 글자) · tickLabels(눈금 라벨). 제어 컴포넌트(value / onValueChange). 막대를 누르면 가까운 손잡이가 이동, 겹친 손잡이는 끄는 방향으로 선택. 관심목록 필터(월세·보증금)에서 사용 |
| **Component** | Tab | `src/shared/components/Tab.tsx` | 한 줄 탭의 한 칸(Figma tab). state(default / selected, 선택 시 주황 SemiBold 글자 + 아래 표시선 2) · label · count(넘기면 이름 오른쪽에 항목 수). 높이 40 고정. 보통은 TabBar가 놓음 |
| **Component** | TabBar | `src/shared/components/TabBar.tsx` | 탭 여러 칸 + 아래 구분선(Figma tabBar). items / value / onChange. layout(필수: fill 균등 분할 2~3개 / scroll 간격 20 가로 스크롤 4개 이상). 높이 40 · 좌우 여백 16 포함이라 화면 가장자리에 놓거나, px-16 부모 안이면 className="-mx-16". 같은 목록의 보기 방식만 바꿀 땐 SegmentControl |
| **Component** | AppBar | `src/shared/components/AppBar.tsx` | 상단 앱 바(높이 56). leading / title / actions 슬롯. 상태바 영역은 제외 |
| **Component** | BasicBadge | `src/shared/components/BasicBadge.tsx` | 기본 뱃지(Figma Basic badge). label · size(small 39×22 / large 52×29, 기본 small). 지금은 outline · primary(주황 테두리)만. 여러 개는 쓰는 쪽에서 `gap-4`. 다른 type·color·review는 `badge/*`·`tag/*` 토큰이 생기면 추가. 평가 표시는 RatingBadge |
| **Component** | RatingBadge | `src/shared/components/RatingBadge.tsx` | 평가 뱃지(Figma ratingBadge). rating(good/neutral/bad, 문구는 평가에 맞게 자동) · size(S 높이 26 / M 33, 기본 S). 읽기 전용 알약. 평가를 고르는 버튼은 RatingOption |
| **Component** | CountBadge | `src/shared/components/CountBadge.tsx` | 개수 배지(Figma Count badge, 주황 원형 16). `max` 초과 시 `99+`. `placement="icon"`이면 배지 왼쪽 끝을 아이콘 오른쪽 끝에서 7 안쪽 · 위로 4에 놓음(한 자리 오른쪽 9, `99+` 약 18 나옴. Figma 가이드 4/14와 달라 확인 필요) |
| **Component** | DotBadge | `src/shared/components/DotBadge.tsx` | 점 뱃지(Figma Dot badge, 6×6 주황 점 + 흰 테두리). `placement`(text · button · circle)로 Figma 가이드 위치 |
| **Component** | RatingOption | `src/shared/components/RatingOption.tsx` | 3단계 평가 선택 버튼 104×100 (Figma ratingOption). type(good/neutral/bad) · state(default/pressed/selected/disabled). role=radio, 누름은 자동 |
| **Component** | JjinbbangFace | `src/shared/components/JjinbbangFace.tsx` | 찐빵 얼굴 평가 아이콘 (Figma jjinbbangFace). name(good/neutral/bad) · type(default 외곽선 / fill 채움+흰 표정) · size · color |
| **Helper** | rating | `src/shared/components/rating.ts` | 평가 공용 값. `RatingType` · `RATING_LABEL`(문구) · `pendingColor`(colors.ts에 아직 없는 Figma 색의 임시 값, B가 토큰 추가하면 `color`로 교체) |
| **Component** | SearchBar | `src/shared/components/SearchBar.tsx` | 검색창(Figma search bar 10개 variant). barStyle(pill/box, Figma `style`) · size(large/medium) · state(default/focused/filled/result). default·result는 눌러서 이동하는 안내 문구형, focused·filled는 입력창 + 최근·추천 검색어 패널(Chip). 입력 화면으로 바꿀 때는 autoFocus 필요 |
| **Component** | SegmentControl | `src/shared/components/SegmentControl.tsx` | 같은 화면에서 보기만 바꾸는 알약 선택(Figma segmentedControl). items(2~3개, 타입으로 제한) / value / onChange. size(medium 40 · small 34, 기본 medium) · width(full 균등 분할 · hug 글자 폭, 기본 full). 페이지·목록을 나눌 땐 TabBar |
| **Component** | Tooltip | `src/shared/components/Tooltip.tsx` | 검정 말풍선(말꼬리 아래 가운데). text · highlightText · onClose |
| **Asset** | Rating Icons | `src/assets/icons/rating/` | 찐빵 얼굴 6개(good/neutral/bad × 외곽선/fill, currentColor, fill의 표정은 흰색). JjinbbangFace에서 사용 |
| **Asset** | Shared Icons | `src/assets/icons/shared/` | 시스템 아이콘에 없는 공용 도형. tooltipTail(툴팁 말꼬리) |
| **Asset** | Map Icons | `src/assets/icons/map/` | 지도 전용 아이콘(현재 위치, 가격 마커 꼬리). 통합 아이콘 세트에 없는 것만 둠 |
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
| **Map** | Component | MapMarker | `src/features/map/components/MapMarker.tsx` | 지도 마커. type(spot/region/province/building) · state(default/selected) |
| **Map** | Component | MapMarkerPrice | `src/features/map/components/MapMarkerPrice.tsx` | 매물 가격 말풍선 마커. area · dealType · price · buildingName |
| **Map** | Component | RoomCard | `src/features/map/components/RoomCard.tsx` | 매물 카드. type(standard/map). 지도·최근 본 매물·관심 목록에서 사용 |
| **Map** | Component | MapFab | `src/features/map/components/MapFab.tsx` | 지도 원형 버튼. icon(favorite/nearby/myLocation) · state(default/active) |
| **Map** | Component | ViewSwitchFab | `src/features/map/components/ViewSwitchFab.tsx` | 지도·리뷰 보기 전환 버튼. view(map/review) |
| **Review** | Component | PriceBox | `src/features/review/components/PriceBox.tsx` | 리뷰 상세 가격 상자. price · maintenance |
| **Review** | Component | LocationInfo | `src/features/review/components/LocationInfo.tsx` | 리뷰 상세 주소와 지도. address · map |
| **Content** | Component | ContentThumbnail | `src/features/content/components/ContentThumbnail.tsx` | 콘텐츠 탭 상단 배너. image · category · title · page · total |
| **Content** | Component | TipBox | `src/features/content/components/TipBox.tsx` | 콘텐츠 본문 꿀팁 상자. title · content |
| **Content** | Component | ActionBar | `src/features/content/components/ActionBar.tsx` | 콘텐츠 상세 하단 공유·좋아요. like(on/off) · likeCount |
| **Content** | Component | ContentCard | `src/features/content/components/ContentCard.tsx` | 콘텐츠 카드. category · title · date · views · likes |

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
