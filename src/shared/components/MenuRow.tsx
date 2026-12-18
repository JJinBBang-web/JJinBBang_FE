/**
 * MenuRow - 아이콘과 이름이 있는 메뉴 한 줄 (Figma: menuRow)
 *
 * @description 누르면 다른 화면으로 이동하는 메뉴에 사용합니다. 누름(pressed) 상태는 자동으로 처리됩니다.
 *
 * @example
 * <MenuRow icon="heart" label="좋아요 한 리뷰" onPress={handleOpenLikedReviews} />
 */
import { Text } from 'react-native';

import { color } from '@/constants/colors';

import { Icon, type IconName } from './Icon';
import { PressableSurface } from './PressableSurface';

export type MenuRowProps = {
  icon: IconName;
  label: string;
  onPress: () => void;
};

export const MenuRow = (props: MenuRowProps) => {
  const { icon, label, onPress } = props;

  return (
    <PressableSurface
      accessibilityLabel={label}
      onPress={onPress}
      className="min-h-[50px] flex-row items-center gap-12 px-16"
    >
      <Icon name={icon} size={22} color={color.icon.icGrayDark} />
      <Text className="typo-KR_Body_16_R flex-1 text-text-01">{label}</Text>
      <Icon name="chevron-right-24" size={20} color={color.icon.icGrayLight} />
    </PressableSurface>
  );
};
