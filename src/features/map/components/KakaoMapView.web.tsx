/**
 * KakaoMapView - 카카오맵을 보여 주는 지도 (웹)
 *
 * @description 앱과 같은 지도 문서를 iframe에 띄웁니다. props와 동작은 `KakaoMapView.tsx`와 같습니다.
 * 웹에서는 지금 접속한 주소(예: http://localhost:8081)가 카카오 [JavaScript SDK 도메인]에 있어야 합니다.
 */
import { useCallback, useEffect, useRef } from 'react';

import { View } from 'react-native';

import { useKakaoMap } from '@/features/map/hooks/useKakaoMap';
import type { KakaoMapViewProps } from '@/features/map/types/kakaoMap';

import { MapLoadError } from './MapLoadError';

type MapWindow = Window & { eval: (script: string) => void };

export const KakaoMapView = (props: KakaoMapViewProps) => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const runScript = useCallback((script: string) => {
    (frameRef.current?.contentWindow as MapWindow | null)?.eval(script);
  }, []);
  const { page, error, reload, handleMessage } = useKakaoMap(props, runScript);

  // iframe 메시지는 window 이벤트로만 받을 수 있어 여기서 구독합니다.
  // eslint-disable-next-line no-restricted-syntax
  useEffect(() => {
    const listener = (event: MessageEvent) => {
      if (event.source === frameRef.current?.contentWindow) handleMessage(event.data);
    };
    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  });

  return (
    <View className="flex-1 overflow-hidden">
      {error ? (
        <MapLoadError reason={error} onRetry={reload} />
      ) : (
        <iframe
          key={page.id}
          ref={frameRef}
          title="지도"
          srcDoc={page.html}
          style={{ width: '100%', height: '100%', border: 0 }}
        />
      )}
    </View>
  );
};
