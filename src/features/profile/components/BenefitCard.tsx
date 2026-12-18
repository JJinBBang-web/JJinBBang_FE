/**
 * BenefitCard - 로그인하면 받을 수 있는 혜택 한 줄 (Figma: benefitCard)
 *
 * @example
 * <BenefitCard icon="pencil-fill" title="첫 리뷰 쓰고 기프티콘 응모하기"
 *   description="이벤트 기간에 첫 리뷰를 남기면 응모할 수 있어요" />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon, type IconName } from '@/shared/components/Icon';

export type BenefitCardProps = {
  icon: IconName;
  title: string;
  description: string;
};

export const BenefitCard = (props: BenefitCardProps) => {
  const { icon, title, description } = props;

  return (
    <View className="flex-row items-center gap-12 rounded-12 bg-background-white px-16 py-[14px]">
      <View className="h-[36px] w-[36px] items-center justify-center rounded-10 bg-surface-primarySubtle">
        <Icon name={icon} size={20} color={color.icon.icPrimary} />
      </View>
      <View className="flex-1 gap-2">
        <Text className="typo-KR_Body_14_SB text-text-01">{title}</Text>
        <Text className="typo-KR_Body_12_R text-text-02">{description}</Text>
      </View>
    </View>
  );
};
