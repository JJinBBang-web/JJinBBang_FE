/**
 * KakaoMapView - 카카오맵을 보여 주는 지도 (iOS · Android)
 *
 * @description 앱 안의 WebView에 카카오맵 JavaScript SDK를 띄웁니다. 웹은 `KakaoMapView.web.tsx`가 쓰입니다.
 * 부모 크기를 꽉 채웁니다. 검색창·버튼은 화면에서 지도 위에 겹쳐 놓습니다.
 * - initialCamera: 처음 위치와 확대 단계. 이후 이동은 ref의 `moveTo`
 * - markers: 지도 위 마커 전체. 바뀐 마커만 다시 그립니다.
 * - onViewChange: 이동·확대가 끝났을 때 보이는 영역
 * 필요한 설정: `.env`의 `EXPO_PUBLIC_KAKAO_MAP_JS_KEY`, 카카오 디벨로퍼스 [JavaScript SDK 도메인]에 `KAKAO_MAP_BASE_URL`
 *
 * @example
 * const mapRef = useRef<KakaoMapHandle>(null);
 * <KakaoMapView ref={mapRef} initialCamera={{ center: { lat: 35.15, lng: 128.1 }, level: 5 }}
 *   markers={markers} onPressMarker={handlePressMarker} />
 */
import { useCallback, useRef } from 'react';

import { Linking, View } from 'react-native';

import { WebView } from 'react-native-webview';

import { useKakaoMap } from '@/features/map/hooks/useKakaoMap';
import type { KakaoMapViewProps } from '@/features/map/types/kakaoMap';
import { KAKAO_MAP_BASE_URL } from '@/features/map/utils/kakaoMapHtml';

import { MapLoadError } from './MapLoadError';

/** 지도 안의 카카오 로고 링크는 앱 밖 브라우저로 엽니다. */
const openExternal = (url: string) => {
  if (/^https?:\/\//.test(url)) Linking.openURL(url).catch(() => undefined);
};

export const KakaoMapView = (props: KakaoMapViewProps) => {
  const webViewRef = useRef<WebView>(null);
  const runScript = useCallback((script: string) => {
    webViewRef.current?.injectJavaScript(script);
  }, []);
  const { page, error, reload, handleMessage } = useKakaoMap(props, runScript);

  return (
    <View className="flex-1 overflow-hidden">
      {error ? (
        <MapLoadError reason={error} onRetry={reload} />
      ) : (
        <WebView
          key={page.id}
          ref={webViewRef}
          source={{ html: page.html, baseUrl: KAKAO_MAP_BASE_URL }}
          originWhitelist={['*']}
          scrollEnabled={false}
          bounces={false}
          overScrollMode="never"
          textZoom={100}
          webviewDebuggingEnabled={__DEV__}
          onMessage={(event) => handleMessage(event.nativeEvent.data)}
          onShouldStartLoadWithRequest={(request) => {
            if (request.navigationType !== 'click') return true;
            openExternal(request.url);
            return false;
          }}
          onOpenWindow={(event) => openExternal(event.nativeEvent.targetUrl)}
          // 메모리가 부족하면 OS가 WebView를 끌 수 있습니다. 흰 화면으로 남지 않게 다시 띄웁니다.
          onContentProcessDidTerminate={reload}
          onRenderProcessGone={reload}
          style={{ flex: 1 }}
        />
      )}
    </View>
  );
};
