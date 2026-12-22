/**
 * Avatar - 동그란 프로필 사진 (Figma: avatar)
 *
 * @description 사진이 없으면 사람 아이콘을 보여줍니다.
 * - size: 56 / 64 / 72 / 80 (디자인 시스템 크기). 100은 가입 완료 화면의 큰 프로필 사진에만 씁니다.
 *
 * @example
 * <Avatar size={72} imageUrl={user.profileImageUrl} />
 */
import { Image, View } from 'react-native';

import { color } from '@/constants/colors';

import { Icon } from './Icon';

export type AvatarSize = 56 | 64 | 72 | 80 | 100;

export type AvatarProps = {
  size?: AvatarSize;
  imageUrl?: string;
};

const DEFAULT_ICON_SIZE = 28;

export const Avatar = (props: AvatarProps) => {
  const { size = 56, imageUrl } = props;

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel="프로필 사진"
      className="items-center justify-center overflow-hidden rounded-full bg-background-graySubtler"
      style={{ width: size, height: size }}
    >
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={{ width: size, height: size }} />
      ) : (
        <Icon name="person" size={DEFAULT_ICON_SIZE} color={color.icon.icGrayLight} />
      )}
    </View>
  );
};
