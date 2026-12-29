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
| **Component** | AppBar | `src/shared/components/AppBar.tsx` | 상단 앱 바(높이 56, Figma App bar). depth(1 로고·제목 20B / 2+ 뒤로가기·제목 18SB) · titleAlign(left/center, center는 양옆 너비를 맞춰 제목을 가운데에) · title · onPressBack · leading · hasLeading · actions. 오른쪽 버튼은 `AppBarIconAction`(아이콘 24, badgeCount) · `AppBarTextAction`. 상태바 영역은 제외 |
| **Component** | BasicBadge | `src/shared/components/BasicBadge.tsx` | 기본 뱃지(Figma Basic badge). label · size(small 39×22 / large 52×29, 기본 small). 지금은 outline · primary(주황 테두리)만. 여러 개는 쓰는 쪽에서 `gap-4`. 다른 type·color·review는 `badge/*`·`tag/*` 토큰이 생기면 추가. 평가 표시는 RatingBadge |
| **Component** | RatingBadge | `src/shared/components/RatingBadge.tsx` | 평가 뱃지(Figma ratingBadge). rating(good/neutral/bad, 문구는 평가에 맞게 자동) · size(S 높이 26 / M 33, 기본 S). 읽기 전용 알약. 평가를 고르는 버튼은 RatingOption |
| **Component** | CountBadge | `src/shared/components/CountBadge.tsx` | 개수 배지(Figma Count badge, 주황 원형 16). `max` 초과 시 `99+`. `placement="icon"`이면 배지 왼쪽 끝을 아이콘 오른쪽 끝에서 7 안쪽 · 위로 4에 놓음(한 자리 오른쪽 9, `99+` 약 18 나옴. Figma 가이드 4/14와 달라 확인 필요) |
| **Component** | DotBadge | `src/shared/components/DotBadge.tsx` | 점 뱃지(Figma Dot badge, 6×6 주황 점 + 흰 테두리). `placement`(text · button · circle)로 Figma 가이드 위치 |
| **Component** | RatingOption | `src/shared/components/RatingOption.tsx` | 3단계 평가 선택 버튼 104×100 (Figma ratingOption). type(good/neutral/bad) · state(default/pressed/selected/disabled) · layout(fixed 104×100 / fill 너비 채움·높이 88). role=radio, 누름은 자동 |
| **Component** | JjinbbangFace | `src/shared/components/JjinbbangFace.tsx` | 찐빵 얼굴 평가 아이콘 (Figma jjinbbangFace). name(good/neutral/bad) · type(default 외곽선 / fill 채움+흰 표정) · size · color |
| **Helper** | rating | `src/shared/components/rating.ts` | 평가 공용 값. `RatingType` · `RATING_LABEL`(문구) |
| **Component** | SearchBar | `src/shared/components/SearchBar.tsx` | 검색창(Figma search bar 10개 variant). barStyle(pill/box, Figma `style`) · size(large/medium) · state(default/focused/filled/result). default·result는 눌러서 이동하는 안내 문구형, focused·filled는 입력창 + 최근·추천 검색어 패널(Chip). 입력 화면으로 바꿀 때는 autoFocus 필요 |
| **Component** | SegmentControl | `src/shared/components/SegmentControl.tsx` | 같은 화면에서 보기만 바꾸는 알약 선택(Figma segmentedControl). items(2~3개, 타입으로 제한) / value / onChange. size(medium 40 · small 34, 기본 medium) · width(full 균등 분할 · hug 글자 폭, 기본 full). 페이지·목록을 나눌 땐 TabBar |
| **Component** | Tooltip | `src/shared/components/Tooltip.tsx` | 말풍선. arrow(bottom-center/right) · surface(black/white) · text · highlightText · trailingText · onClose |
| **Asset** | Rating Icons | `src/assets/icons/rating/` | 찐빵 얼굴 6개(good/neutral/bad × 외곽선/fill, currentColor, fill의 표정은 흰색). JjinbbangFace에서 사용 |
| **Asset** | Shared Icons | `src/assets/icons/shared/` | 시스템 아이콘에 없는 공용 도형. tooltipTail · tooltipTailRight(툴팁 말꼬리) · logoJjinbbang(App bar 찐빵 로고, 브랜드 색 고정) |
| **Asset** | Review Icons | `src/assets/icons/review/` | 리뷰 탭 전용 그림. feedBannerBackground · feedBannerBubble(FeedBanner), lockBackground · lockDocument(인증 유도 카드) |
| **Asset** | Map Icons | `src/assets/icons/map/` | 지도 전용 아이콘(현재 위치, 가격 마커 꼬리). 통합 아이콘 세트에 없는 것만 둠 |
| **Component** | BottomCTA | `src/shared/components/BottomCTA.tsx` | 화면 하단 고정 버튼 영역. layout(single/horizontal/vertical) · primary · secondary · safeArea |
| **Component** | Dialog | `src/shared/components/Dialog.tsx` | 화면 중앙 팝업(딤 포함). layout(horizontal/vertical) · title · description · primary · secondary · isOpen · onClose |
| **Component** | Toast | `src/shared/components/Toast.tsx` | 짧은 안내 메시지. type(success/error/information/warning) · message. 위치와 시간은 화면에서 정함 |
| **Component** | PaginationDot | `src/shared/components/PaginationDot.tsx` | 점 페이지 표시(최대 5개). total · current |
| **Component** | PaginationNumber | `src/shared/components/PaginationNumber.tsx` | 숫자 페이지 버튼 하나. type(number/pre/next/double_pre/double_next) · state(selected/default) |
| **Component** | NumberIndicator | `src/shared/components/NumberIndicator.tsx` | 이미지 위 "1/10" 표시. current · total · onPress |
| **Component** | CategoryTag | `src/shared/components/CategoryTag.tsx` | 콘텐츠 카테고리 태그. category(tip/realEstate/life/campus) · surface(category/white) |
| **Component** | BottomSheet | `src/shared/components/BottomSheet.tsx` | 딤 위로 올라오는 모달 시트(Figma atomic_bottom_sheet). isOpen · onClose · title · subtitle · hasCloseButton · footer(`BottomSheetButton`). 높이는 내용에 맞추고 화면 80%까지 |
| **Component** | TextField | `src/shared/components/TextField.tsx` | 한 줄 입력(Figma text field). size(large 56 / small 48) · state(입력 중·완료는 자동, success/error/required/disabled/readonly) · label · message · hasCount · rightIcon · time · button |
| **Component** | TextArea | `src/shared/components/TextArea.tsx` | 여러 줄 입력(Figma text area). size(large / small) · state · message · hasCount |
| **Component** | FieldFrame | `src/shared/components/FieldFrame.tsx` | TextField·TextArea 공통 틀(라벨, 안내 문구, 글자 수, 상태별 색). 화면에서 직접 쓰지 않음 |
| **Component** | Checkbox | `src/shared/components/Checkbox.tsx` | 체크박스. type(circle/check_mark) · state(default/selected/disabled) · label · size(large/small) · weight |
| **Component** | Radio | `src/shared/components/Radio.tsx` | 라디오 버튼. type(on/off) · label · size · weight. 묶음은 accessibilityRole="radiogroup" View |
| **Component** | RadioCard | `src/shared/components/RadioCard.tsx` | 카드 모양 라디오. RadioCard(basic) · RadioIconCard(icon, 제목·설명). type(on/off) |
| **Component** | Toggle | `src/shared/components/Toggle.tsx` | 켜고 끄는 스위치. type(default/selected) · size(large 51×31 / small 40×24, Android는 한 크기) |
| **Component** | Dropdown | `src/shared/components/Dropdown.tsx` | 목록에서 하나 고르는 선택 상자(Figma dropdown box). size · state · label · value · onChange. 항목이 많으면 4번째를 반만 보여 줌 |
| **Component** | Select | `src/shared/components/Select.tsx` | 글자와 화살표만 있는 작은 선택 버튼(정렬 등). size(small/medium/large) · label |
| **Component** | Accordion | `src/shared/components/Accordion.tsx` | 제목을 누르면 펼쳐지는 항목(FAQ). title · content · hasQuestionMark |
| **Component** | StepIndicator | `src/shared/components/StepIndicator.tsx` | 단계 진행 막대. steps · currentStep |
| **Component** | Avatar | `src/shared/components/Avatar.tsx` | 동그란 프로필 사진. size(56/64/72/80) · imageUrl, 없으면 사람 아이콘 |
| **Component** | PressableSurface | `src/shared/components/PressableSurface.tsx` | 누르는 동안 검은 덮개가 깔리는 영역. pressedOpacity(기본 0.04) · className. 목록 행·FAB의 눌림 표시에 사용 |
| **Component** | MenuRow | `src/shared/components/MenuRow.tsx` | 아이콘과 이름이 있는 메뉴 한 줄. icon · label · onPress |
| **Component** | OptionRow | `src/shared/components/OptionRow.tsx` | 제목과 설명이 있는 선택지 한 줄(누르면 다음 단계). title · description |
| **Component** | SectionHeader | `src/shared/components/SectionHeader.tsx` | 구역 제목과 전체보기. title · onPressMore |
| **Component** | EmptyState | `src/shared/components/EmptyState.tsx` | 내용이 없을 때 안내. icon · title · description · button |
| **Hook** | useBottomSheetMotion | `src/shared/hooks/useBottomSheetMotion.ts` | BottomSheet 열림·닫힘 애니메이션과 끌어내려 닫기 |
| **Hook** | useFieldFocus | `src/shared/hooks/useFieldFocus.ts` | 입력 컴포넌트가 포커스되면 '입력 중(selected)' 상태로 바꿈 |
| **Hook** | useKeyboardVisible | `src/shared/hooks/useKeyboardVisible.ts` | 화면 키보드가 올라와 있는지 |

---

## 🧩 도메인 공용 기능 (Features)
> 두 개 이상의 화면에서 공유되는 비즈니스 로직 및 도메인 UI입니다. (`src/features/`)

| 도메인 | 종류(Component/Hook/Store) | 이름 | 파일 경로 | 역할 및 설명 |
| :--- | :--- | :--- | :--- | :--- |
| **Navigation** | Component | BottomNavigation | `src/features/tabs/components/BottomNavigation.tsx` | 하단 고정 탭 바 (Figma Bottom navigation, active). `app/(tabs)/_layout.tsx`의 tabBar로 사용 |
| **Navigation** | Component | TabItem | `src/features/tabs/components/TabItem.tsx` | 하단 내비게이션 탭 하나 (Figma tab item, tab · state=on/off) |
| **Map** | Component | MapMarker | `src/features/map/components/MapMarker.tsx` | 지도 마커. type(spot/region/province/building) · state(default/selected) |
| **Map** | Component | MapMarkerPrice | `src/features/map/components/MapMarkerPrice.tsx` | 매물 가격 말풍선 마커. area · dealType · price · buildingName |
| **Map** | Component | RoomCard | `src/features/map/components/RoomCard.tsx` | 매물 카드. type(standard/map) · rating(standard에서 RatingBadge 표시). 지도·최근 본 매물·관심 목록에서 사용 |
| **Map** | Component | MapFab | `src/features/map/components/MapFab.tsx` | 지도 원형 버튼. icon(favorite/nearby/myLocation) · state(default/active) |
| **Map** | Component | ViewSwitchFab | `src/features/map/components/ViewSwitchFab.tsx` | 지도·리뷰 보기 전환 버튼. view(map/review) |
| **Map** | Component | KakaoMapView | `src/features/map/components/KakaoMapView.tsx` | 카카오맵 지도(앱은 WebView, 웹은 `KakaoMapView.web.tsx`의 iframe). initialCamera · markers · onViewChange · onPressMarker · onPressMap · onSearchResult, ref로 moveTo/setMyLocation/search |
| **Map** | Component | MapLoadError | `src/features/map/components/MapLoadError.tsx` | 지도를 띄우지 못했을 때 안내. KakaoMapView 안에서만 사용 |
| **Map** | Hook | useKakaoMap | `src/features/map/hooks/useKakaoMap.ts` | 지도 문서와 앱의 메시지 연결, 마커 전달, 다시 불러오기. KakaoMapView(앱·웹) 공용 |
| **Map** | Util | kakaoMapHtml | `src/features/map/utils/kakaoMapHtml.ts` | 지도 문서 HTML 생성과 메시지 변환. 등록 도메인 `KAKAO_MAP_BASE_URL`. 지도 위 마커 모양은 여기서 HTML로 그림 |
| **Map** | Type | kakaoMap | `src/features/map/types/kakaoMap.ts` | 지도 좌표·영역·마커·메시지 타입 |
| **Review** | Component | PriceBox | `src/features/review/components/PriceBox.tsx` | 리뷰 상세 가격 상자. price · maintenance |
| **Review** | Component | LocationInfo | `src/features/review/components/LocationInfo.tsx` | 리뷰 상세 주소와 지도. address · map |
| **Content** | Component | ContentThumbnail | `src/features/content/components/ContentThumbnail.tsx` | 콘텐츠 탭 상단 배너. image · category · title · page · total |
| **Content** | Component | TipBox | `src/features/content/components/TipBox.tsx` | 콘텐츠 본문 꿀팁 상자. title · content |
| **Content** | Component | ActionBar | `src/features/content/components/ActionBar.tsx` | 콘텐츠 상세 하단 공유·좋아요. like(on/off) · likeCount |
| **Content** | Component | ContentCard | `src/features/content/components/ContentCard.tsx` | 콘텐츠 카드. size(large/small) · category · title · date · views · likes |
| **Auth** | Component | LoginBottomSheet | `src/features/auth/components/LoginBottomSheet.tsx` | 로그인이 필요할 때 올라오는 시트. isOpen · onClose · onPressKakaoLogin |
| **Auth** | Component | TermsRow | `src/features/auth/components/TermsRow.tsx` | 약관 동의 한 줄. type(all/item) · label · isAgreed · onToggle · onPressDetail |
| **Profile** | Component | ProfileHeader | `src/features/profile/components/ProfileHeader.tsx` | MY 화면 맨 위 내 정보. nickname · email · verifyChip |
| **Profile** | Component | VerifyChip | `src/features/profile/components/VerifyChip.tsx` | 학교 인증 여부 표시. status(unverified/reviewing/verified) · label |
| **Profile** | Component | ActivitySummary | `src/features/profile/components/ActivitySummary.tsx` | 내 활동 숫자(리뷰·좋아요·조회) |
| **Profile** | Component | BenefitCard | `src/features/profile/components/BenefitCard.tsx` | 로그인 혜택 한 줄. icon · title · description |
| **Review** | Component | FeedBanner | `src/features/review/components/FeedBanner.tsx` | 리뷰 피드 배너(Figma feedBanner). type: 맨 위 ask → thanks / 중간 rate → submit → write, resume(이어 쓰기). type마다 필요한 props가 다름 |
| **Review** | Component | ReviewCard | `src/features/review/components/ReviewCard.tsx` | 리뷰 피드 카드(Figma reviewCard). rating · verifiedLabel · time · address · title · description · photoUrls(0장 숨김 / 2장 이상 +N) · viewCount · likeCount(0이면 숨김) · isBlurred(미인증 사용자에게 본문 블러, expo-blur) · onPress · onPressMap |
| **Review** | Component | ReviewRow | `src/features/review/components/ReviewRow.tsx` | 리뷰 피드 후기 한 줄(Figma 리뷰/후기 행). rating · verifiedLabel · time · address · title · description · photoUrls(0장 none / 1장 single / 2장 이상 +N) · viewCount · likeCount(0이면 숨김) · onPressMap |
| **Review** | Component | WriteFab | `src/features/review/components/WriteFab.tsx` | 후기 쓰기 떠 있는 버튼. 위치는 화면에서 |
| **Review** | Component | WritableReviewRow | `src/features/review/components/WritableReviewRow.tsx` | 아직 안 쓴 후기 안내 한 줄. count · description |
| **Review** | Component | ProgressHeader | `src/features/review/components/ProgressHeader.tsx` | 리뷰 작성 닫기 버튼과 진행 막대. total · step · onClose |
| **Review** | Component | RequirementRow | `src/features/review/components/RequirementRow.tsx` | 리뷰 작성 조건 안내 한 줄. icon · text |
| **Review** | Component | PhotoUpload | `src/features/review/components/PhotoUpload.tsx` | 리뷰 사진 올리기. title · photoUrls · onPressAdd · onRemove |
| **Review** | Component | PhotoThumb | `src/features/review/components/PhotoThumb.tsx` | 올린 사진 한 장(PhotoThumb)과 추가 칸(AddPhotoThumb) |
| **Verify** | Component | VerifyMethodTabs | `src/features/verify/components/VerifyMethodTabs.tsx` | 학교 인증 방식 고르기. value(freshman/enrolled) · onChange |
| **Verify** | Component | VerifyCodeInput | `src/features/verify/components/VerifyCodeInput.tsx` | 인증번호 입력 칸. 투명 입력란 하나로 붙여넣기·자동 완성 지원. value · onChange · state(default/error) |
| **Verify** | Component | FileUpload | `src/features/verify/components/FileUpload.tsx` | 합격증 파일 올리기. file · onPressCamera · onPressPick · onRemove |
| **Verify** | Component | CriteriaSummary | `src/features/verify/components/CriteriaSummary.tsx` | 합격증 인증 기준 요약. 누르면 VerifyGuideSheet |
| **Verify** | Component | VerifyGuideSheet | `src/features/verify/components/VerifyGuideSheet.tsx` | 인증 기준 바텀시트. isOpen · onClose |
| **Verify** | Component | PrivacyNotice | `src/features/verify/components/PrivacyNotice.tsx` | 회색 바탕 짧은 안내 한 줄. text |
| **Verify** | Component | VerifyStatusBanner | `src/features/verify/components/VerifyStatusBanner.tsx` | 학교 인증 진행 상태 안내. status(reviewing/rejected/completed) · description · onPressAction · onClose |
| **Verify** | Component | VerifyNotificationItem | `src/features/verify/components/VerifyNotificationItem.tsx` | 학교 인증 결과 알림 한 줄. state(pass/fail) · view(unread/read) · title · time · description |

---

## 📍 지역 자산 기반 (Screen Local Assets) - [승격 대기열]
> 현재 `src/screens` (단일 화면) 내부에 종속되어 있으나, 응집도가 높아 향후 다른 화면에서 재사용(Feature/Shared 승격)될 여지가 높은 핵심 지역 로직들입니다. 타 화면에서 접근 시 즉각 승격시켜야 합니다.

| 소속 화면 | 종류 | 이름 | 파일 경로 | 역할 및 설계 의도 |
| :--- | :--- | :--- | :--- | :--- |
| **Main** | Screen | MainScreen | `src/screens/Main/MainScreen.tsx` | 홈 탭 진입 화면 ([상세](./src/screens/Main/README.md)) |
| **Map** | Screen | MapScreen | `src/screens/Map/MapScreen.tsx` | 지도에서 매물 찾기(`/map`, 홈 탭) ([상세](./src/screens/Map/README.md)) |
| **HeartList** | Screen | HeartListScreen | `src/screens/HeartList/HeartListScreen.tsx` | 관심 목록 탭 진입 화면 ([상세](./src/screens/HeartList/README.md)) |
| **Review** | Screen | ReviewScreen | `src/screens/Review/ReviewScreen.tsx` | 리뷰 탭 진입 화면 ([상세](./src/screens/Review/README.md)) |
| **Review** | Component | LockedReviews | `src/screens/Review/components/LockedReviews.tsx` | 미인증 사용자용 흐린 리뷰 + 인증 유도 카드 |
| **Review** | Component | VerifyPromptCard | `src/screens/Review/components/VerifyPromptCard.tsx` | 학교 인증 유도 카드. onPressVerify |
| **Review** | Component | RoomTypeSheet | `src/screens/Review/components/RoomTypeSheet.tsx` | 후기 쓸 방 유형 고르기. isOpen · onClose · onSelect |
| **Review** | Hook | useReviewFeed | `src/screens/Review/hooks/useReviewFeed.ts` | 리뷰 목록·인증 여부·쓰던 후기 (임시 데이터) |
| **Review** | Hook | useMiddleBanner | `src/screens/Review/hooks/useMiddleBanner.ts` | 피드 중간 배너 단계 |
| **Content** | Screen | ContentScreen | `src/screens/Content/ContentScreen.tsx` | 콘텐츠 탭 진입 화면 ([상세](./src/screens/Content/README.md)) |
| **Content** | Hook | useContentFeed | `src/screens/Content/hooks/useContentFeed.ts` | 상단 배너·카테고리별 콘텐츠 목록 (임시 데이터) |
| **ContentDetail** | Screen | ContentDetailScreen | `src/screens/ContentDetail/ContentDetailScreen.tsx` | 콘텐츠 상세 화면. contentId ([상세](./src/screens/ContentDetail/README.md)) |
| **ContentDetail** | Component | ArticleBody | `src/screens/ContentDetail/components/ArticleBody.tsx` | 본문 블록(문단·소제목·목록·이미지·꿀팁) 나열. blocks |
| **ContentDetail** | Hook | useContentDetail | `src/screens/ContentDetail/hooks/useContentDetail.ts` | 콘텐츠 본문·추천 글 (임시 데이터) |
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
| **Constant** | Shadows | `src/constants/shadows.ts` | header · dock · flat · raised · float · elevated · floatingPanel · floatingButton · sheet (boxShadow) |
| **Constant** | Grid | `src/constants/grid.ts` | mobile(375, 4col) · tablet(768, 8col) · desktop(1920, 12col), 마진·거터 16 |
| **Constant** | Fonts | `src/constants/fonts.ts` | v1 폰트 사이즈 정의 (레거시, 신규 코드는 Typography 사용) |
| **Constant** | Config | `src/constants/index.ts` | 전역 상수 통합 Export |
| **Config** | Tailwind | `tailwind.config.ts` | NativeWind 테마. 색·여백·모서리·글자 클래스를 src/constants 토큰에서 생성 (`bg-surface-primary`, `p-16`, `rounded-10`, `typo-KR_Body_14_SB`) |
| **Style** | Global CSS | `src/styles/global.css` | Tailwind 진입 CSS. `app/_layout.tsx`에서 import |

---

## 📝 관리 준수 사항
1. **검색 우선 주의**: 컴포넌트/훅/스토어를 만들기 전 반드시 이 문서를 확인합니다.
2. **역함수 방어 (No Reverse Import)**: `Screens` 내부의 모듈을 다른 화면이 필요로 하게 되면 직접 `import` 해선 안 됩니다. 즉시 해당 모듈을 `Features` 단으로 파일 위치를 이동(승격)시키고 이 문서에 등록해야 합니다.

## 🎨 디자인시스템 컴포넌트 작성 규칙
1. **props 이름**: Figma variant는 이름과 값을 그대로 씁니다(`type`, `size`, `state` 등). 그 밖의 prop은 아래를 따릅니다.
   - 글자: 버튼·칩처럼 한 줄 글자 `text`, 체크박스·탭·메뉴 같은 컨트롤 이름 `label`, 제목·설명 `title`·`description`, 알림 문구 `message`
   - 열림·닫힘: `isOpen`·`onClose` (Android 뒤로 가기·딤 누르기도 `onClose`)
   - 여러 개 중 고르기: `value`·`onChange`
   - boolean은 `is`·`has`·`can`으로 시작합니다.
2. **접근성**: 상태는 `aria-selected`·`aria-checked`·`aria-disabled`·`aria-expanded`로 씁니다. (`accessibilityState`는 쓰지 않음)
3. **글자**: `typo-*` 클래스만 씁니다. Figma 값이 타이포 토큰에 없으면 임의값으로 두지 말고 디자인 확인 후 토큰을 추가합니다.
4. **색**: 컴포넌트에서는 용도 토큰(`color`, Tailwind `bg-surface-*` 등)만 씁니다. `palette`와 hex는 `src/constants`에서만 씁니다.
5. **그림자**: `shadows` 토큰만 씁니다. 인라인 `boxShadow`는 쓰지 않습니다.
6. **눌림 표시**: 면 위에 검은 덮개가 깔리는 눌림은 `PressableSurface`를 씁니다. 색이 바뀌는 눌림은 Button처럼 컴포넌트 안에서 처리합니다.
7. **등록**: 새 폴더·컴포넌트·훅은 같은 PR에서 이 문서에 등록합니다. (`npm run check:all`)
