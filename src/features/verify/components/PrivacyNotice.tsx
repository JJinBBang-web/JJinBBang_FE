/**
 * PrivacyNotice - 회색 바탕의 짧은 안내 한 줄 (Figma: privacyNotice)
 *
 * @example
 * <PrivacyNotice text="메일이 안 오면 스팸함을 확인해 주세요" />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type PrivacyNoticeProps = {
  text: string;
};

export const PrivacyNotice = (props: PrivacyNoticeProps) => {
  const { text } = props;

  return (
    <View className="flex-row gap-6 rounded-8 bg-background-graySubtler px-12 py-10">
      <Icon name="circleExclamation" size={16} color={color.icon.icGrayDark} />
      <Text className="typo-KR_Body_12_R flex-1 text-text-02">{text}</Text>
    </View>
  );
};
