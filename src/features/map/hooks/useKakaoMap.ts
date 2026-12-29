/**
 * useKakaoMap - 카카오맵 문서와 앱 사이의 연결을 맡는 훅
 *
 * @description KakaoMapView(앱)와 KakaoMapView.web(웹)이 함께 씁니다. 문서를 어디에 띄우는지만 다르고
 * 메시지 처리, 마커 전달, 다시 불러오기는 여기서 합니다.
 * - 지도가 준비되기 전에 받은 명령은 모아 두었다가 준비되면 보냅니다.
 * - reload: 문서를 새로 띄웁니다. 마지막으로 보던 위치에서 다시 시작합니다.
 *
 * @param props KakaoMapView의 props
 * @param runScript 지도 문서에서 스크립트를 실행하는 함수
 */
import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

import type { KakaoMapViewProps, MapCommand, MapErrorReason } from '@/features/map/types/kakaoMap';
import { createKakaoMapHtml, parseMapEvent, toMapScript } from '@/features/map/utils/kakaoMapHtml';

const APP_KEY = (process.env.EXPO_PUBLIC_KAKAO_MAP_JS_KEY ?? '').trim();

export const useKakaoMap = (props: KakaoMapViewProps, runScript: (script: string) => void) => {
  const { ref, initialCamera, markers, onViewChange, onPressMarker, onPressMap, onSearchResult } =
    props;

  const [page, setPage] = useState(() => ({
    id: 0,
    html: createKakaoMapHtml(APP_KEY, initialCamera),
  }));
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<MapErrorReason | null>(APP_KEY ? null : 'missingKey');

  const lastCamera = useRef(initialCamera);
  const pendingCommands = useRef<MapCommand[]>([]);

  const send = useCallback(
    (command: MapCommand) => {
      if (isReady) runScript(toMapScript(command));
      else pendingCommands.current.push(command);
    },
    [isReady, runScript],
  );

  // 상태를 가공하지 않고, React 밖에 있는 지도 문서에 마커만 맞춰 줍니다.
  // eslint-disable-next-line no-restricted-syntax
  useEffect(() => {
    if (!isReady) return;
    pendingCommands.current.forEach((command) => runScript(toMapScript(command)));
    pendingCommands.current = [];
    runScript(toMapScript({ type: 'setMarkers', markers }));
  }, [isReady, markers, runScript]);

  useImperativeHandle(
    ref,
    () => ({
      moveTo: (center, level) => send({ type: 'moveTo', center, level }),
      setMyLocation: (position) => send({ type: 'setMyLocation', position }),
      search: (keyword) => send({ type: 'search', keyword }),
    }),
    [send],
  );

  const reload = () => {
    if (!APP_KEY) return;
    setIsReady(false);
    setError(null);
    setPage((prev) => ({
      id: prev.id + 1,
      html: createKakaoMapHtml(APP_KEY, lastCamera.current),
    }));
  };

  const handleMessage = (data: unknown) => {
    const event = parseMapEvent(data);
    switch (event?.type) {
      case 'ready':
        setIsReady(true);
        break;
      case 'error':
        setError('loadFailed');
        break;
      case 'viewChange':
        lastCamera.current = { center: event.view.center, level: event.view.level };
        onViewChange?.(event.view);
        break;
      case 'pressMarker':
        onPressMarker?.(event.id);
        break;
      case 'pressMap':
        onPressMap?.();
        break;
      case 'searchResult':
        onSearchResult?.(event.place);
        break;
    }
  };

  return { page, error, reload, handleMessage };
};
