/**
 * WriteFab - 화면 위에 떠 있는 후기 쓰기 버튼 (Figma: writeFab)
 *
 * @description 놓는 위치는 화면에서 정합니다.
 *
 * @example
 * <View className="absolute bottom-16 right-16">
 *   <WriteFab onPress={handleWriteReview} />
 * </View>
 */
import { color, palette } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';
import { PressableSurface } from '@/shared/components/PressableSurface';

export type WriteFabProps = {
  onPress: () => void;
};

const FAB_SHADOW = `0px 4px 14px 0px ${palette.neutral.black10}`;

export const WriteFab = (props: WriteFabProps) => {
  const { onPress } = props;

  return (
    <PressableSurface
      accessibilityLabel="후기 쓰기"
      pressedOpacity={0.12}
      onPress={onPress}
      className="h-[56px] w-[56px] items-center justify-center rounded-full bg-surface-primary"
      style={{ boxShadow: FAB_SHADOW }}
    >
      <Icon name="pencil" color={color.icon.icWhite} />
    </PressableSurface>
  );
};
