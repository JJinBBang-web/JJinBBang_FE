/**
 * SectionHeader - 구역 제목과 전체보기 (Figma: sectionHeader)
 *
 * @description onPressMore를 넘기면 오른쪽에 "전체보기"가 나타납니다.
 *
 * @example
 * <SectionHeader title="내가 쓴 찐빵" onPressMore={handleOpenMyReviews} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';

import { Icon } from './Icon';

export type SectionHeaderProps = {
  title: string;
  onPressMore?: () => void;
};

export const SectionHeader = (props: SectionHeaderProps) => {
  const { title, onPressMore } = props;

  return (
    <View className="flex-row items-center justify-between pb-12">
      <Text accessibilityRole="header" className="typo-KR_Headline_18_B shrink text-text-01">
        {title}
      </Text>
      {onPressMore ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${title} 전체보기`}
          hitSlop={12}
          onPress={onPressMore}
          className="flex-row items-center gap-2"
        >
          <Text className="typo-KR_Body_14_R text-text-03">전체보기</Text>
          <Icon name="chevron-right-16" size={12} color={color.icon.icGray} />
        </Pressable>
      ) : null}
    </View>
  );
};
