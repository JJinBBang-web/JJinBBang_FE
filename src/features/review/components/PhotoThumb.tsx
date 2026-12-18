/**
 * PhotoThumb - 올린 사진 한 장과 사진 추가 칸 (Figma: photoThumb)
 *
 * @description
 * - PhotoThumb (Figma type=photo): 사진과 삭제 버튼. 삭제 버튼은 사진 밖으로 6만큼 나옵니다.
 * - AddPhotoThumb (Figma type=add): 누르면 사진을 더 고릅니다.
 *
 * @example
 * <PhotoThumb photoUrl={photo} onRemove={handleRemove} />
 * <AddPhotoThumb onPress={handlePickPhoto} />
 */
import { Image, Pressable, View } from 'react-native';

import { palette } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type PhotoThumbProps = {
  photoUrl: string;
  onRemove: () => void;
};

export type AddPhotoThumbProps = {
  onPress: () => void;
};

const THUMB_SIZE = 80;
const REMOVE_BUTTON_SHADOW = `0px 2px 8px 0px ${palette.neutral.black20}`;

export const PhotoThumb = (props: PhotoThumbProps) => {
  const { photoUrl, onRemove } = props;

  return (
    <View>
      <View className="overflow-hidden rounded-12 bg-background-graySubtle">
        <Image source={{ uri: photoUrl }} style={{ width: THUMB_SIZE, height: THUMB_SIZE }} />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="사진 삭제"
        hitSlop={8}
        onPress={onRemove}
        className="absolute right-[-6px] top-[-6px] h-20 w-20 items-center justify-center rounded-full bg-background-white"
        style={{ boxShadow: REMOVE_BUTTON_SHADOW }}
      >
        <Icon name="circleClose-fill" size={16} />
      </Pressable>
    </View>
  );
};

export const AddPhotoThumb = (props: AddPhotoThumbProps) => {
  const { onPress } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="사진 추가"
      onPress={onPress}
      className="items-center justify-center rounded-12 bg-background-graySubtle"
      style={{ width: THUMB_SIZE, height: THUMB_SIZE }}
    >
      <Icon name="plus" />
    </Pressable>
  );
};
