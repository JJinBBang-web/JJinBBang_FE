/**
 * 학교 로고 이미지 (Figma: ✅ Icon · Icons-School)
 *
 * 로고 SVG에 그림이 들어 있어 용량이 커서 32pt 기준 PNG(@1x·@2x·@3x)로 관리합니다.
 * 피그마의 16·20·24·32 사이즈는 같은 그림을 줄인 것이므로 한 장을 크기만 바꿔 씁니다.
 */
import type { ImageSourcePropType } from 'react-native';

export const SCHOOL_LOGO = {
  gnu: require('@/assets/images/shared/school/school-gnu.png'), // 경상국립대
  pnu: require('@/assets/images/shared/school/school-pnu.png'), // 부산대
  knu: require('@/assets/images/shared/school/school-knu.png'), // 경북대
  jnu: require('@/assets/images/shared/school/school-jnu.png'), // 전남대
  jbnu: require('@/assets/images/shared/school/school-jbnu.png'), // 전북대
  cnu: require('@/assets/images/shared/school/school-cnu.png'), // 충남대
  cbnu: require('@/assets/images/shared/school/school-cbnu.png'), // 충북대
  kangwon: require('@/assets/images/shared/school/school-kangwon.png'), // 강원대
  jejunu: require('@/assets/images/shared/school/school-jejunu.png'), // 제주대
  snu: require('@/assets/images/shared/school/school-snu.png'), // 서울대
} satisfies Record<string, ImageSourcePropType>;

export type SchoolCode = keyof typeof SCHOOL_LOGO;
