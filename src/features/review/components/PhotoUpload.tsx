/**
 * PhotoUpload - 리뷰에 사진 올리기 (Figma: photoUpload)
 *
 * @description 사진이 있으면 아래에 목록이 나타나고, 최대 장수를 채우면 더 올릴 수 없습니다.
 * 사진첩을 여는 일은 화면에서 처리합니다.
 *
 * @example
 * <PhotoUpload title="방 사진을 1장 이상 올려주세요" photoUrls={photos}
 *   onPressAdd={handlePickPhotos} onRemove={handleRemovePhoto} />
 */
import { Pressable, ScrollView, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

import { AddPhotoThumb, PhotoThumb } from './PhotoThumb';

export type PhotoUploadProps = {
  title: string;
  photoUrls: string[];
  onPressAdd: () => void;
  onRemove: (photoUrl: string) => void;
};

type PhotoListProps = Omit<PhotoUploadProps, 'title'>;

export const MAX_PHOTO_COUNT = 10;

const PhotoList = (props: PhotoListProps) => {
  const { photoUrls, onPressAdd, onRemove } = props;

  return (
    // 위·오른쪽 여백 6은 사진 밖으로 나온 삭제 버튼이 잘리지 않게 합니다.
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingTop: 6, paddingRight: 6 }}
    >
      {photoUrls.map((photoUrl) => (
        <PhotoThumb key={photoUrl} photoUrl={photoUrl} onRemove={() => onRemove(photoUrl)} />
      ))}
      {photoUrls.length < MAX_PHOTO_COUNT ? <AddPhotoThumb onPress={onPressAdd} /> : null}
    </ScrollView>
  );
};

export const PhotoUpload = (props: PhotoUploadProps) => {
  const { title, photoUrls, onPressAdd, onRemove } = props;
  const isFull = photoUrls.length >= MAX_PHOTO_COUNT;

  return (
    <View className="gap-10">
      <Text className="typo-KR_Body_16_SB mb-6 text-text-02">{title}</Text>

      <View className="rounded-16 bg-background-graySubtler p-8">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="사진 올리기"
          aria-disabled={isFull}
          disabled={isFull}
          onPress={onPressAdd}
          className="h-[190px] items-center justify-center gap-8 rounded-12 border-[1.5px] border-dashed border-border-disabled bg-background-white"
        >
          <Icon name="image" size={36} color={color.icon.icGrayLight} />
          <View className="items-center gap-2">
            <Text className="typo-KR_Body_16_R text-text-04">사진 올리기</Text>
            <Text className="typo-KR_Body_12_R text-text-04">
              {`최대 ${MAX_PHOTO_COUNT}장까지 올릴 수 있어요`}
            </Text>
          </View>
        </Pressable>
      </View>

      {photoUrls.length > 0 ? (
        <PhotoList photoUrls={photoUrls} onPressAdd={onPressAdd} onRemove={onRemove} />
      ) : null}
    </View>
  );
};
