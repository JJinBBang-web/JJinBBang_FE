/**
 * 카카오맵 공용 타입 - 화면과 지도(WebView) 사이에서 주고받는 값
 *
 * @description 지도 방식이 바뀌어도(WebView → 네이티브 SDK) 화면 코드가 그대로이도록 카카오 SDK 타입을 쓰지 않습니다.
 */
export type LatLng = { lat: number; lng: number };

export type MapBounds = { south: number; west: number; north: number; east: number };

/** level은 카카오맵 확대 단계입니다. 1이 가장 가깝고 14가 가장 멉니다. */
export type MapCamera = { center: LatLng; level: number };

export type MapView = MapCamera & { bounds: MapBounds };

export type MapPlace = LatLng & { name: string };

/** 지도 위 마커. 모양은 디자인시스템의 MapMarker · MapMarkerPrice와 같습니다. */
export type MapMarkerData = LatLng & { id: string; isSelected?: boolean } & (
    | { type: 'spot'; count: number }
    | { type: 'region'; count: number; label: string }
    | { type: 'province'; label: string }
    | { type: 'price'; area: string; dealType: string; price: string; buildingName?: string }
  );

/** missingKey: .env에 키가 없음 / loadFailed: SDK를 받지 못함(네트워크, 도메인 미등록, 잘못된 키) */
export type MapErrorReason = 'missingKey' | 'loadFailed';

/** 앱 → 지도 */
export type MapCommand =
  | { type: 'setMarkers'; markers: MapMarkerData[] }
  | { type: 'moveTo'; center: LatLng; level?: number }
  | { type: 'setMyLocation'; position: LatLng }
  | { type: 'search'; keyword: string };

/** 지도 → 앱 */
export type MapEvent =
  | { type: 'ready' }
  | { type: 'error' }
  | { type: 'viewChange'; view: MapView }
  | { type: 'pressMarker'; id: string }
  | { type: 'pressMap' }
  | { type: 'searchResult'; place: MapPlace | null };

export type KakaoMapHandle = {
  moveTo: (center: LatLng, level?: number) => void;
  setMyLocation: (position: LatLng) => void;
  /** 장소 이름으로 검색합니다. 결과는 `onSearchResult`로 옵니다. */
  search: (keyword: string) => void;
};

export type KakaoMapViewProps = {
  ref?: React.Ref<KakaoMapHandle>;
  /** 처음 보여 줄 위치. 이후 이동은 ref의 `moveTo`를 씁니다. */
  initialCamera: MapCamera;
  markers: MapMarkerData[];
  onViewChange?: (view: MapView) => void;
  onPressMarker?: (id: string) => void;
  onPressMap?: () => void;
  /** 찾은 곳이 없으면 null */
  onSearchResult?: (place: MapPlace | null) => void;
};
