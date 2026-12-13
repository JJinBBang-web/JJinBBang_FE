/**
 * EmptyState - 보여줄 내용이 없을 때의 안내 (Figma: emptyState)
 *
 * @description 설명과 버튼은 필요할 때만 넘깁니다.
 *
 * @example
 * <EmptyState icon="search" title="찾는 건물이 없어요" description="주소로 다시 찾아 보세요" />
 * <EmptyState icon="documentText" title="아직 쓴 후기가 없어요"
 *   button={{ text: '후기 쓰기', leftIcon: <Icon name="plus" size={16} />, onPress: handleWrite }} />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';

import { Button, type ButtonProps } from './Button';
import { Icon, type IconName } from './Icon';

export type EmptyStateProps = {
  icon: IconName;
  title: string;
  description?: string;
  button?: Pick<ButtonProps, 'text' | 'leftIcon' | 'onPress'>;
};

export const EmptyState = (props: EmptyStateProps) => {
  const { icon, title, description, button } = props;

  return (
    <View className="items-center gap-6 px-24 py-32">
      <View className="mb-6 h-[60px] w-[60px] items-center justify-center rounded-full bg-background-graySubtler">
        <Icon name={icon} size={28} color={color.icon.icGray} />
      </View>
      <Text className="typo-KR_Body_16_SB text-center text-text-01">{title}</Text>
      {description ? (
        <Text className="typo-KR_Body_14_R text-center text-text-03">{description}</Text>
      ) : null}
      {button ? (
        <Button {...button} size="medium" type="primary-line" className="mt-10" />
      ) : null}
    </View>
  );
};
