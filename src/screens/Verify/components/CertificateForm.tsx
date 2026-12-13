/**
 * CertificateForm - 신입생 인증: 합격증 올리기 (Figma: VRF-01 합격증 인증)
 *
 * @description 사진 찍기나 파일 선택을 처음 누르면 인증 기준 요약이 함께 나타납니다.
 *
 * @example
 * <CertificateForm file={file} errorMessage={errorMessage} onPressCamera={handleTakePhoto}
 *   onPressPick={handlePickFile} onRemove={removeFile} onPressGuide={handleOpenGuide} />
 */
import { useState } from 'react';

import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { CriteriaSummary } from '@/features/verify/components/CriteriaSummary';
import { FileUpload, type FileUploadProps } from '@/features/verify/components/FileUpload';
import { Icon } from '@/shared/components/Icon';

export type CertificateFormProps = FileUploadProps & {
  errorMessage?: string;
  onPressGuide: () => void;
};

export const CertificateForm = (props: CertificateFormProps) => {
  const { file, errorMessage, onPressCamera, onPressPick, onRemove, onPressGuide } = props;

  const [hasTriedUpload, setHasTriedUpload] = useState(false);

  const handlePressCamera = () => {
    setHasTriedUpload(true);
    onPressCamera();
  };

  const handlePressPick = () => {
    setHasTriedUpload(true);
    onPressPick();
  };

  return (
    <View className="gap-8">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="합격증 또는 입학허가서, 인증 기준 보기"
        hitSlop={12}
        onPress={onPressGuide}
        className="flex-row items-center gap-4 self-start"
      >
        <Text className="typo-KR_Body_14_SB text-text-01">합격증 또는 입학허가서</Text>
        <Icon name="circleInfo" size={16} color={color.icon.icGrayDark} />
      </Pressable>

      {hasTriedUpload && !file ? <CriteriaSummary onPress={onPressGuide} /> : null}

      <FileUpload
        file={file}
        onPressCamera={handlePressCamera}
        onPressPick={handlePressPick}
        onRemove={onRemove}
      />

      {errorMessage ? (
        <Text accessibilityLiveRegion="polite" className="typo-KR_Body_12_R text-text-danger">
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
};
