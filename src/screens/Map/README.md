# 🗺️ Map Screen

## 📝 기능 명세
- 카카오맵에서 매물을 찾는 화면 (Figma 섹션 `4636:69812`, SCR 지도_02 ~ 08)
- 확대 단계에 따라 마커가 도 → 시 → 동 → 매물 묶음 → 매물 가격으로 바뀝니다. (`getMarkerUnit`)
- 도·시 마커를 누르면 확대하고, 동·묶음·가격 마커를 누르면 아래에 매물 카드 시트가 올라옵니다.
- 지도를 불러온 지역 밖으로 옮기면 [이 지역 매물보기]가 켜집니다. 누르면 그 지역을 다시 불러오고 목록을 엽니다.
- 별 버튼: 찜한 매물만 보기 / 핀 버튼: 지금 보이는 매물 목록 / 과녁 버튼: 현재 위치
- 검색은 카카오맵 장소 검색을 쓰고, 첫 번째 결과로 이동합니다.

## 🗺️ 네비게이션
- **경로**: `/map` (app/(tabs)/(main)/map.tsx, 홈 탭이 켜진 상태)
- **이동 가능 화면**: 리뷰 탭(리뷰로 보기), 관심 목록 탭(찜 목록)

## 🏗️ 구성 요소
- **Components**: MapHeader(검색창·필터 바), SearchOverlay(검색어 입력), FilterModal(전체 필터), RoomSheet(매물 카드 시트)
- **Hooks**: useMapFilter(필터 조건), useMapRooms(매물·마커, **임시 데이터**), useMyLocation(현재 위치)
- 지도는 `@/features/map/components/KakaoMapView`

## ⚙️ 설정
- `.env`: `EXPO_PUBLIC_KAKAO_MAP_JS_KEY` (바꾼 뒤에는 `npx expo start -c`)
- 카카오 디벨로퍼스 > JavaScript 키 > JavaScript SDK 도메인: `https://www.jjinbbang.kr` (`KAKAO_MAP_BASE_URL`과 같아야 함). 웹으로 볼 때는 `http://localhost:8081`도 필요

## 🚧 남은 일
- 지도 API 연결 (매물·사진·개수), 매물 상세로 이동
- SCR 지도_01 첫 진입 안내 (1/3만 디자인이 있음)
- 필터 버튼별 바텀시트 (디자인이 없어 지금은 모두 전체 필터를 엽니다)
