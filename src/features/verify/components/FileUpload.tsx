/**
 * FileUpload - 합격증 파일 올리기 (Figma: fileUpload)
 *
 * @description file이 없으면 올리는 방법(사진 찍기·파일 선택)을, 있으면 올린 파일을 보여줍니다.
 * 카메라와 파일 선택 창을 여는 일은 화면에서 처리합니다.
 *
 * @example
 * <FileUpload file={file} onPressCamera={handleTakePhoto} onPressPick={handlePickFile} onRemove={handleRemove} />
 */
import { Image, Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type UploadedFile = {
  name: string;
  /** 파일 크기와 진행 상태 (예: "2.3MB · 업로드 완료") */
  info: string;
  /** 사진 미리보기 주소. PDF처럼 미리보기가 없으면 문서 아이콘을 보여줍니다. */
  previewUrl?: string;
};

export type FileUploadProps = {
  file?: UploadedFile;
  onPressCamera: () => void;
  onPressPick: () => void;
  onRemove: () => void;
};

type UploadButtonProps = {
  label: string;
  onPress: () => void;
};

type UploadedFileCardProps = {
  file: UploadedFile;
  onRemove: () => void;
};

const UploadButton = (props: UploadButtonProps) => {
  const { label, onPress } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="h-[44px] flex-1 items-center justify-center rounded-8 bg-background-graySubtler active:bg-background-graySubtle"
    >
      <Text className="typo-KR_Body_14_SB text-text-01">{label}</Text>
    </Pressable>
  );
};

const UploadedFileCard = (props: UploadedFileCardProps) => {
  const { file, onRemove } = props;

  return (
    <View className="flex-row items-center gap-12 rounded-12 border border-border-disabled bg-surface-white py-12 pl-12 pr-4">
      <View className="h-[56px] w-[56px] items-center justify-center overflow-hidden rounded-8 bg-background-graySubtler">
        {file.previewUrl ? (
          <Image source={{ uri: file.previewUrl }} style={{ width: 56, height: 56 }} />
        ) : (
          <Icon name="documentText" color={color.icon.icGray} />
        )}
      </View>

      <View className="flex-1 gap-2">
        <Text numberOfLines={1} className="typo-KR_Body_16_SB text-text-01">
          {file.name}
        </Text>
        <Text numberOfLines={1} className="typo-KR_Body_14_R text-text-02">
          {file.info}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="선택한 파일 삭제"
        onPress={onRemove}
        className="h-[44px] w-[44px] items-center justify-center"
      >
        <View className="h-[28px] w-[28px] items-center justify-center rounded-full bg-background-graySubtler">
          <Icon name="close" size={14} color={color.icon.icGrayDark} />
        </View>
      </Pressable>
    </View>
  );
};

export const FileUpload = (props: FileUploadProps) => {
  const { file, onPressCamera, onPressPick, onRemove } = props;

  if (file) return <UploadedFileCard file={file} onRemove={onRemove} />;

  return (
    <View className="items-center gap-6 rounded-12 border-[1.5px] border-dashed border-border-inactive3 bg-surface-white px-16 pb-20 pt-24">
      <Icon name="attachment" color={color.icon.icGrayDark} />
      <View className="items-center gap-4">
        <Text className="typo-KR_Body_16_SB text-text-01">합격증 사진을 올려 주세요</Text>
        <Text className="typo-KR_Body_14_R text-text-02">JPG, PNG, PDF · 최대 10MB</Text>
      </View>
      <View className="mt-12 w-full flex-row gap-8">
        <UploadButton label="사진 찍기" onPress={onPressCamera} />
        <UploadButton label="파일 선택" onPress={onPressPick} />
      </View>
    </View>
  );
};
