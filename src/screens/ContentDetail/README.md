# 📖 ContentDetail Screen

## 📝 기능 명세
- 콘텐츠 한 건의 본문을 읽는 화면 (Figma: 찐빵 콘텐츠 탭 SCR 02)
- **본문**: 문단 · 소제목 · 목록 · 이미지 · 꿀팁 상자를 데이터 순서대로 보여줌
- **함께 보면 좋은 글**: 추천 콘텐츠 2개. 누르면 그 콘텐츠 상세로 이동
- **하단 바**: 공유 · 좋아요. 좋아요는 화면 안에서만 켜고 꺼지며 저장되지 않음

## 🗺️ 네비게이션
- **경로**: `/content/:id` (app/content/[id].tsx)
- **이동 가능 화면**:
  - 이전 화면 (뒤로 가기). 이전 화면이 없으면 콘텐츠 탭
  - 다른 콘텐츠 상세 (`/content/:id`)
- **연결 예정** (`ContentDetailScreen.tsx`의 TODO): 공유하기

## 📡 데이터 및 상태
- **API**: 아직 없음. `useContentDetail`이 어떤 id든 같은 임시 글을 돌려줌

## 🏗️ 구성 요소
- **Screen**: `src/screens/ContentDetail/ContentDetailScreen.tsx`
- **Components**: `src/screens/ContentDetail/components/` (ArticleBody)
- **Hooks**: `src/screens/ContentDetail/hooks/` (useContentDetail)
- **공용**: `features/content`(ContentCard · TipBox · ActionBar) · `shared`(AppBar · CategoryTag · SectionHeader)
