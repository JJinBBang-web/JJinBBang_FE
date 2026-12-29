# 📝 Review Screen

## 📝 기능 명세
- 우리 학교 리뷰를 모아 보고, 배너로 후기 쓰기를 권하는 화면 (Figma: 찐빵 리뷰 탭 SCR 01~05)
- **학교 미인증** (SCR 01): 리뷰 2개를 흐리게 보여주고 그 위에 학교 인증 유도 카드를 띄움
- **맨 위 배너** (SCR 02): `ask` → "아직 없어요"를 누르면 `thanks`, "살아봤어요"를 누르면 방 유형 시트
- **방 유형 시트** (SCR 03): 배너의 "살아봤어요"·"후기 쓰기", App bar의 쓰기 아이콘으로 열림
- **중간 배너** (SCR 04·05): 두 번째 리뷰 뒤. `rate` → `submit` → `write`, 쓰던 후기가 있으면 `resume`. 닫으면 화면을 다시 열 때까지 숨김

## 🗺️ 네비게이션
- **경로**: `/review` (app/(tabs)/(review)/review.tsx)
- **이동 가능 화면**:
  - 홈 (Tab)
  - 관심 목록 (Tab)
  - 콘텐츠 (Tab)
  - MY (Tab)
  - 지도 (`/map`): 지도로 보기 버튼, 리뷰 카드의 지도 버튼
- **연결 예정** (`ReviewScreen.tsx`의 TODO): 후기 쓰기 · 이어 쓰기, 학교 인증, 리뷰 상세

## 📡 데이터 및 상태
- **API**: 아직 없음. `useReviewFeed`가 임시 데이터를 돌려줌
- **화면 상태 확인**: `useReviewFeed.ts`의 `MOCK_USER`를 바꿈 (`isSchoolVerified: false` → SCR 01, `remainingDraftSteps: 3` → SCR 04)

## 🏗️ 구성 요소
- **Screen**: `src/screens/Review/ReviewScreen.tsx`
- **Components**: `src/screens/Review/components/` (LockedReviews · VerifyPromptCard · RoomTypeSheet)
- **Hooks**: `src/screens/Review/hooks/` (useReviewFeed · useMiddleBanner)
- **공용**: `features/review`(FeedBanner · ReviewCard) · `features/map`(ViewSwitchFab) · `shared`(AppBar · Tooltip · BottomSheet · OptionRow · Button)
