/**
 * ProgressHeader - 리뷰 작성 화면 위쪽의 닫기 버튼과 진행 막대 (Figma: progressHeader)
 *
 * @description
 * - total: 전체 단계 수 (전세 리뷰 6, 월세 리뷰 7처럼 달라질 수 있습니다)
 * - step: 현재 단계 (1부터)
 *
 * @example
 * <ProgressHeader total={6} step={2} onClose={handleCloseReview} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type ProgressHeaderProps = {
  total: number;
  step: number;
  onClose: () => void;
};

export const ProgressHeader = (props: ProgressHeaderProps) => {
  const { total, step, onClose } = props;

  return (
    <View className="h-[56px] flex-row items-center gap-12 px-16">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="닫기"
        hitSlop={10}
        onPress={onClose}
      >
        <Icon name="close" color={color.icon.icGrayDark} />
      </Pressable>

      <View
        accessibilityRole="progressbar"
        accessibilityLabel={`${total}단계 중 ${step}단계`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step}
        className="h-6 flex-1 overflow-hidden rounded-full bg-surface-graySubtle"
      >
        <View
          className="h-full rounded-full bg-icon-icDefault"
          style={{ width: `${(step / total) * 100}%` }}
        />
      </View>

      <Text className="typo-KR_Body_14_SB text-text-01">{`${step} / ${total}`}</Text>
    </View>
  );
};
