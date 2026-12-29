# 📰 Content Screen

## 📝 기능 명세
- 자취·학교생활에 도움 되는 콘텐츠를 모아 보는 화면 (Figma: 찐빵 콘텐츠 탭 SCR 01)
- **상단 배너**: 대표 콘텐츠 1개. 배너를 넘기는 방식(자동·스와이프)이 정해지지 않아 첫 장만 보여줌
- **카테고리 칩**: 전체 · 꿀팁 · 부동산 · 생활 · 학교생활 중 하나를 고르면 목록을 거름
- **목록**: 2열 카드. 카드나 배너를 누르면 콘텐츠 상세로 이동

## 🗺️ 네비게이션
- **경로**: `/content` (app/(tabs)/(content)/content.tsx)
- **이동 가능 화면**:
  - 콘텐츠 상세 (`/content/:id`)
  - 홈 (Tab)
  - 관심 목록 (Tab)
  - 리뷰 (Tab)
  - MY (Tab)

## 📡 데이터 및 상태
- **API**: 아직 없음. `useContentFeed`가 임시 데이터를 돌려줌

## 🏗️ 구성 요소
- **Screen**: `src/screens/Content/ContentScreen.tsx`
- **Hooks**: `src/screens/Content/hooks/` (useContentFeed)
- **공용**: `features/content`(ContentThumbnail · ContentCard) · `shared`(AppBar · ChipGroup · Chip)
