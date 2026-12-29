/**
 * useMyLocation - 현재 위치 권한을 받고 좌표를 돌려주는 훅
 *
 * @description 버튼을 눌렀을 때만 권한을 묻습니다. 실패하면 화면에 보여 줄 문구를 함께 돌려줍니다.
 */
import { useState } from 'react';

import * as Location from 'expo-location';

import type { LatLng } from '@/features/map/types/kakaoMap';

type MyLocationResult = { position: LatLng } | { errorMessage: string };

export const useMyLocation = () => {
  const [isLocating, setIsLocating] = useState(false);

  const getMyLocation = async (): Promise<MyLocationResult> => {
    setIsLocating(true);
    try {
      const { granted: isGranted } = await Location.requestForegroundPermissionsAsync();
      if (!isGranted) return { errorMessage: '설정에서 위치 권한을 허용해 주세요' };

      const { coords } = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      return { position: { lat: coords.latitude, lng: coords.longitude } };
    } catch {
      return { errorMessage: '현재 위치를 찾지 못했어요' };
    } finally {
      setIsLocating(false);
    }
  };

  return { isLocating, getMyLocation };
};
