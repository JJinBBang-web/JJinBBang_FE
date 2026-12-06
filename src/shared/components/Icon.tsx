/**
 * Icon - 찐빵 ver.2 시스템 아이콘 (Figma: ✅ Icon · system icon)
 *
 * @description 아이콘 키로 SVG를 골라 그립니다. 단색 아이콘은 `color`로 색을 바꿀 수 있고,
 * 브랜드 컬러 아이콘과 학교 로고(PNG)는 원본 색을 그대로 씁니다.
 *
 * 아이콘 키 규칙 (피그마 variant 이름 기반)
 * - 화살표: `{name}-{direction}[-thick]-{size}` 예) chevron-up-24, arrow-left-thick-16
 * - 일반: `{name}[-{type}]` 예) bell, bell-fill, close-thick, logoKakao-color
 * - 학교: `school-{code}` 예) school-gnu (크기는 size로 지정, 16·20·24·32)
 * - sns: `sns-{sns}-{color}` 예) sns-kakao-color
 *
 * @example
 * <Icon name="chevron-right-24" />
 * <Icon name="heart-fill" size={20} color={color.icon.favoriteOn} />
 * <Icon name="school-gnu" size={20} />
 */
import { Image } from 'react-native';

import { color as colorToken } from '@/constants/colors';

import { ICON_REGISTRY, type IconName as SvgIconName } from './iconRegistry';
import { SCHOOL_LOGO, type SchoolCode } from './schoolLogo';

export type IconName = SvgIconName | `school-${SchoolCode}`;

export type IconProps = {
  name: IconName;
  /** 아이콘 크기(px). 기본 24 */
  size?: number;
  /** 단색 아이콘 색. 기본 color.icon.icDefault */
  color?: string;
};

const SCHOOL_PREFIX = 'school-';

const isSchoolIcon = (name: IconName): name is `school-${SchoolCode}` =>
  name.startsWith(SCHOOL_PREFIX);

export const Icon = (props: IconProps) => {
  const { name, size = 24, color = colorToken.icon.icDefault } = props;

  if (isSchoolIcon(name)) {
    const code = name.slice(SCHOOL_PREFIX.length) as SchoolCode;
    return <Image source={SCHOOL_LOGO[code]} style={{ width: size, height: size }} />;
  }

  const SvgIcon = ICON_REGISTRY[name];
  return <SvgIcon width={size} height={size} color={color} />;
};
