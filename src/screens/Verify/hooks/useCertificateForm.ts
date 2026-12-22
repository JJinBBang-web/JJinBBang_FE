/**
 * useCertificateForm - 신입생 인증(합격증) 입력 상태
 *
 * @description 카메라로 찍거나 파일에서 고른 합격증의 형식과 용량을 검사하고, 통과한 파일만 보관합니다.
 * 파일을 고르면 화면 읽기 프로그램에 「파일 {파일명} 선택됨」을 알립니다.
 *
 * @example
 * const certificate = useCertificateForm();
 * <FileUpload onPressCamera={certificate.takePhoto} onPressPick={certificate.pickFile} ... />
 */
import { useState } from 'react';

import { AccessibilityInfo } from 'react-native';

import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';

import type { UploadedFile } from '@/features/verify/components/FileUpload';

type PickedFile = {
  name: string;
  /** 파일 크기(byte). 기기가 알려주지 않으면 비어 있습니다. */
  size?: number;
  mimeType: string;
  uri: string;
};

/** 고르지 않고 닫았으면 canceled, 권한이 없으면 errorMessage를 돌려줍니다. */
type PickResult = { file: PickedFile } | { errorMessage: string } | 'canceled';

const BYTES_PER_MB = 1024 * 1024;
const MAX_FILE_SIZE_MB = 10;
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

// TODO: 화면정의서에 권한 거부 문구가 정해지면 바꿉니다.
const CAMERA_PERMISSION_MESSAGE = '사진을 찍으려면 설정에서 카메라 권한을 허용해 주세요';

const takePhotoAsync = async (): Promise<PickResult> => {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) return { errorMessage: CAMERA_PERMISSION_MESSAGE };

  const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 });
  if (result.canceled) return 'canceled';

  const photo = result.assets[0];
  return {
    file: {
      name: photo.fileName ?? '합격증.jpg',
      size: photo.fileSize,
      mimeType: photo.mimeType ?? 'image/jpeg',
      uri: photo.uri,
    },
  };
};

const pickDocumentAsync = async (): Promise<PickResult> => {
  const result = await DocumentPicker.getDocumentAsync({ type: ALLOWED_MIME_TYPES });
  if (result.canceled) return 'canceled';

  const document = result.assets[0];
  return {
    file: {
      name: document.name,
      size: document.size,
      mimeType: document.mimeType ?? '',
      uri: document.uri,
    },
  };
};

const getFileError = (file: PickedFile) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimeType)) return 'JPG, PNG, PDF만 올릴 수 있어요';
  if (file.size !== undefined && file.size > MAX_FILE_SIZE_MB * BYTES_PER_MB) {
    return `${MAX_FILE_SIZE_MB}MB 이하로 올려 주세요`;
  }
  return undefined;
};

const toUploadedFile = (file: PickedFile): UploadedFile => ({
  name: file.name,
  info: file.size === undefined ? '업로드 완료' : `${(file.size / BYTES_PER_MB).toFixed(1)}MB · 업로드 완료`,
  previewUrl: file.mimeType.startsWith('image/') ? file.uri : undefined,
});

export const useCertificateForm = () => {
  const [pickedFile, setPickedFile] = useState<PickedFile>();
  const [errorMessage, setErrorMessage] = useState<string>();

  const applyPickResult = (result: PickResult) => {
    if (result === 'canceled') return;
    if ('errorMessage' in result) {
      setErrorMessage(result.errorMessage);
      return;
    }
    const fileError = getFileError(result.file);
    setErrorMessage(fileError);
    if (fileError) {
      setPickedFile(undefined);
      return;
    }
    setPickedFile(result.file);
    AccessibilityInfo.announceForAccessibility(`파일 ${result.file.name} 선택됨`);
  };

  const takePhoto = async () => applyPickResult(await takePhotoAsync());
  const pickFile = async () => applyPickResult(await pickDocumentAsync());
  const removeFile = () => setPickedFile(undefined);

  return {
    file: pickedFile && toUploadedFile(pickedFile),
    errorMessage,
    /** 화면을 떠날 때 물어볼 만큼 입력한 내용이 있는지 */
    hasInput: pickedFile !== undefined,
    canSubmit: pickedFile !== undefined,
    takePhoto,
    pickFile,
    removeFile,
  };
};
