/**
 * kakaoMapHtml - WebView 안에서 카카오맵을 그리는 HTML을 만드는 유틸
 *
 * @description 카카오맵 JavaScript SDK를 불러와 지도를 띄우고, 앱과 JSON 메시지를 주고받습니다.
 * - 앱 → 지도: `toMapScript(command)`를 WebView에 실행합니다.
 * - 지도 → 앱: `parseMapEvent(data)`로 읽습니다.
 * 마커는 지도 안에서 HTML로 그리므로, 모양을 바꿀 때 MapMarker · MapMarkerPrice와 함께 고칩니다.
 */
import { color, palette } from '@/constants/colors';
import type { MapCamera, MapCommand, MapEvent } from '@/features/map/types/kakaoMap';

/**
 * WebView 문서의 주소. 카카오 디벨로퍼스 [JavaScript SDK 도메인]에 등록된 주소와 같아야 지도가 뜹니다.
 */
export const KAKAO_MAP_BASE_URL = 'https://www.jjinbbang.kr';

/** script 태그 안에 넣어도 안전한 JSON 글자로 바꿉니다. */
const toSafeJson = (value: unknown) =>
  JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

/** 앱의 명령을 지도 문서에서 실행할 스크립트로 바꿉니다. */
export const toMapScript = (command: MapCommand) =>
  `window.jjinbbangMap && window.jjinbbangMap.receive(${toSafeJson(command)}); true;`;

/** 지도에서 온 메시지를 읽습니다. 형식이 다르면 null */
export const parseMapEvent = (data: unknown): MapEvent | null => {
  if (typeof data !== 'string') return null;
  try {
    const event = JSON.parse(data);
    return typeof event?.type === 'string' ? (event as MapEvent) : null;
  } catch {
    return null;
  }
};

const MARKER_CSS = `
  .anchor { position: relative; width: 0; height: 0; }
  .marker { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); cursor: pointer;
    display: flex; align-items: center; justify-content: center; white-space: nowrap; border-radius: 999px;
    font-weight: 600; letter-spacing: -0.6px; line-height: 1.5; }
  .spot { min-width: 36px; height: 36px; padding: 0 8px; font-size: 16px; color: ${color.text.white};
    border: 1px solid ${color.border.primary}; background: ${color.surface.primary}CC; }
  .spot.selected { min-width: 40px; height: 40px; }
  .region { height: 29px; font-size: 14px; color: ${color.text.primary}; padding-right: 16px; gap: 8px;
    border: 1px solid ${color.border.primary}; background: ${color.surface.white}; }
  .region .count { display: flex; align-items: center; justify-content: center; min-width: 29px; height: 29px;
    margin: -1px 0 -1px -1px; padding: 0 8px; border-radius: 999px; color: ${color.text.white};
    background: ${color.surface.primary}; }
  .province { height: 29px; padding: 0 8px; font-size: 14px; color: ${color.text.white};
    background: ${color.surface.primary}; }
  .price { position: absolute; left: 0; bottom: 0; transform: translateX(-50%); cursor: pointer;
    display: flex; flex-direction: column; align-items: center; white-space: nowrap;
    font-weight: 600; letter-spacing: -0.6px; line-height: 1.5; }
  .bubble { min-width: 60px; padding: 6px 12px; border-radius: 6px; text-align: center; font-size: 12px;
    color: ${color.text.white}; background: ${color.surface.primary}; box-shadow: 0 2px 8px ${palette.neutral.black20}; }
  .bubble .sub { font-size: 10px; color: ${color.text.whiteSubtle}; }
  .tail { width: 0; height: 0; border: 5.5px solid transparent; border-bottom: 0;
    border-top: 7px solid ${color.surface.primary}; }
  .building { position: absolute; left: 0; top: 5px; transform: translateX(-50%); white-space: nowrap;
    padding: 2px 8px; border-radius: 999px; font-size: 10px; font-weight: 600; letter-spacing: -0.2px;
    line-height: 1.4; color: ${color.text.white}; background: ${color.surface.overlay}; }
  .me { position: absolute; left: -9px; top: -9px; width: 12px; height: 12px; border-radius: 50%;
    border: 3px solid ${color.surface.white}; background: ${color.surface.positive};
    box-shadow: 0 2px 8px ${palette.neutral.black20}; }
`;

/** 지도 문서 안에서 도는 코드. 오래된 Android WebView도 있어 ES5 문법으로 씁니다. */
const MAP_SCRIPT = `
(function () {
  var map, places, me, overlays = {};
  function send(event) {
    var data = JSON.stringify(event);
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(data);
    else window.parent.postMessage(data, '*');
  }
  function el(className, text, parent) {
    var node = document.createElement('div');
    node.className = className;
    if (text !== undefined) node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  }
  function sendView() {
    var b = map.getBounds(), sw = b.getSouthWest(), ne = b.getNorthEast(), c = map.getCenter();
    send({ type: 'viewChange', view: {
      center: { lat: c.getLat(), lng: c.getLng() }, level: map.getLevel(),
      bounds: { south: sw.getLat(), west: sw.getLng(), north: ne.getLat(), east: ne.getLng() } } });
  }
  function draw(m) {
    var anchor = el('anchor');
    var node;
    if (m.type === 'price') {
      node = el('price', undefined, anchor);
      var bubble = el('bubble', undefined, node);
      el('sub', m.area + ' ' + m.dealType, bubble);
      el('', m.price, bubble);
      el('tail', undefined, node);
      if (m.buildingName) el('building', m.buildingName, anchor);
    } else {
      node = el('marker ' + m.type + (m.isSelected ? ' selected' : ''), undefined, anchor);
      if (m.type === 'region') el('count', m.count, node);
      el('', m.type === 'spot' ? m.count : m.label, node);
    }
    anchor.addEventListener('click', function (e) {
      e.stopPropagation();
      send({ type: 'pressMarker', id: m.id });
    });
    return anchor;
  }
  function overlay(position, content, zIndex) {
    return new kakao.maps.CustomOverlay({
      map: map, position: new kakao.maps.LatLng(position.lat, position.lng),
      content: content, xAnchor: 0, yAnchor: 0, zIndex: zIndex, clickable: true });
  }
  var handlers = {
    setMarkers: function (c) {
      var next = {};
      c.markers.forEach(function (m) {
        var signature = JSON.stringify(m), prev = overlays[m.id];
        if (prev && prev.signature === signature) { next[m.id] = prev; delete overlays[m.id]; return; }
        next[m.id] = { signature: signature, overlay: overlay(m, draw(m), m.isSelected ? 2 : 1) };
      });
      Object.keys(overlays).forEach(function (id) { overlays[id].overlay.setMap(null); });
      overlays = next;
    },
    moveTo: function (c) {
      if (c.level) map.setLevel(c.level);
      map.setCenter(new kakao.maps.LatLng(c.center.lat, c.center.lng));
      sendView();
    },
    setMyLocation: function (c) {
      if (me) me.setMap(null);
      var anchor = el('anchor');
      el('me', undefined, anchor);
      me = overlay(c.position, anchor, 0);
    },
    search: function (c) {
      places.keywordSearch(c.keyword, function (data, status) {
        var hit = status === kakao.maps.services.Status.OK && data[0];
        send({ type: 'searchResult',
          place: hit ? { name: hit.place_name, lat: Number(hit.y), lng: Number(hit.x) } : null });
      });
    }
  };
  window.jjinbbangMap = { receive: function (c) { if (map && handlers[c.type]) handlers[c.type](c); } };

  var script = document.createElement('script');
  script.src = CONFIG.sdkUrl;
  script.onerror = function () { send({ type: 'error' }); };
  script.onload = function () {
    if (!window.kakao || !kakao.maps) { send({ type: 'error' }); return; }
    kakao.maps.load(function () {
      map = new kakao.maps.Map(document.getElementById('map'), {
        center: new kakao.maps.LatLng(CONFIG.center.lat, CONFIG.center.lng), level: CONFIG.level });
      places = new kakao.maps.services.Places();
      kakao.maps.event.addListener(map, 'idle', sendView);
      kakao.maps.event.addListener(map, 'click', function () { send({ type: 'pressMap' }); });
      window.addEventListener('resize', function () { map.relayout(); sendView(); });
      send({ type: 'ready' });
      sendView();
    });
  };
  document.head.appendChild(script);
})();
`;

/**
 * 지도 문서 전체를 만듭니다.
 *
 * @param appKey 카카오 JavaScript 키
 * @param camera 처음 보여 줄 위치와 확대 단계
 */
export const createKakaoMapHtml = (appKey: string, camera: MapCamera) => {
  const config = {
    sdkUrl: `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(appKey)}&libraries=services&autoload=false`,
    ...camera,
  };

  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<style>
  html, body, #map { width: 100%; height: 100%; margin: 0; padding: 0; overflow: hidden; }
  body { font-family: Pretendard, -apple-system, 'Noto Sans KR', sans-serif;
    -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent; }
  .marker, .region .count { box-sizing: border-box; }
  ${MARKER_CSS}
</style>
</head>
<body>
<div id="map"></div>
<script>var CONFIG = ${toSafeJson(config)};${MAP_SCRIPT}</script>
</body>
</html>`;
};
