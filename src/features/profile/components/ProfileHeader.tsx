/**
 * ProfileHeader - MY 화면 맨 위의 내 정보 (Figma: profileHeader)
 *
 * @example
 * <ProfileHeader nickname="익명의 찐빵이" email="user123***@gmail.com"
 *   verifyChip={{ status: 'verified', label: '경상국립대 인증 완료' }} />
 */
import { Text, View } from 'react-native';

import { Avatar } from '@/shared/components/Avatar';

import { VerifyChip, type VerifyChipProps } from './VerifyChip';

export type ProfileHeaderProps = {
  nickname: string;
  email: string;
  imageUrl?: string;
  verifyChip: VerifyChipProps;
};

export const ProfileHeader = (props: ProfileHeaderProps) => {
  const { nickname, email, imageUrl, verifyChip } = props;

  return (
    <View className="flex-row items-center gap-16 px-16 pb-20 pt-4">
      <Avatar size={72} imageUrl={imageUrl} />
      <View className="flex-1 gap-4">
        <Text numberOfLines={1} className="typo-KR_Headline_20_B text-text-01">
          {nickname}
        </Text>
        <VerifyChip {...verifyChip} />
        <Text numberOfLines={1} className="typo-KR_Body_12_R text-text-04">
          {email}
        </Text>
      </View>
    </View>
  );
};
