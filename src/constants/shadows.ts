/**
 * Shadow 토큰 (Figma: ✅ shadows)
 *
 * React Native 0.76+ 의 `boxShadow` 스타일을 사용합니다. (iOS · Android · Web 공통)
 * 사용 예: <View style={[styles.card, shadows.flat]} />
 */
import type { ViewStyle } from 'react-native';

import { palette } from './colors';

type ShadowStyle = Pick<ViewStyle, 'boxShadow'>;

const createShadow = (x: number, y: number, blur: number, colorValue: string): ShadowStyle => ({
  boxShadow: `${x}px ${y}px ${blur}px 0px ${colorValue}`,
});

export const shadows = {
  /** 스크롤 시 header container 하단 */
  header: createShadow(0, 4, 6, palette.neutral.black04),
  /** Button dock. 상단에만 그림자 */
  dock: createShadow(0, -4, 8, palette.neutral.black06),
  /** Card. Container와 배경 구분 보조 */
  flat: createShadow(0, 1, 2, palette.neutral.black06),
  /** Pop up 강조, Card */
  raised: createShadow(0, 2, 16, palette.neutral.black08),
  /** FAB 등 스크롤과 무관하게 고정되는 UI */
  float: createShadow(0, 1, 2, palette.neutral.black06),
  /**
   * 아래 셋은 Figma에 스타일로 등록되지 않은 값입니다. 컴포넌트 수치를 그대로 옮겼고, 디자인 확인 후 정리합니다.
   */
  /** 지도 FAB·마커, 토글 손잡이, 사진 삭제 버튼 */
  elevated: createShadow(0, 2, 8, palette.neutral.black20),
  /** 입력 중인 검색창과 검색어 패널 */
  floatingPanel: createShadow(0, 2, 4, palette.neutral.black20),
  /** 후기 쓰기 FAB */
  floatingButton: createShadow(0, 4, 14, palette.neutral.black10),
  /** Bottom sheet. 가장 큰 강조 */
  sheet: createShadow(0, 4, 20, palette.neutral.black30),
} as const;
