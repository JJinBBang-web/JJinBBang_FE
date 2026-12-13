/**
 * useCertificateForm - 신입생 인증(합격증) 입력 상태
 *
 * @description 고른 파일의 형식과 용량을 검사하고, 통과한 파일만 보관합니다.
 *
 * @example
 * const certificate = useCertificateForm();
 * certificate.selectFile({ name: '합격증.jpg', size: 2400000, mimeType: 'image/jpeg', uri });
 */
import { useState } from 'react';

import type { UploadedFile } from '@/features/verify/components/FileUpload';

export type PickedFile = {
  name: string;
  /** 파일 크기(byte) */
  size: number;
  mimeType: string;
  uri: string;
};

const BYTES_PER_MB = 1024 * 1024;
const MAX_FILE_SIZE_MB = 10;
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

const getFileError = (file: PickedFile) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimeType)) return 'JPG, PNG, PDF만 올릴 수 있어요';
  if (file.size > MAX_FILE_SIZE_MB * BYTES_PER_MB) return `${MAX_FILE_SIZE_MB}MB 이하로 올려 주세요`;
  return undefined;
};

const toUploadedFile = (file: PickedFile): UploadedFile => ({
  name: file.name,
  info: `${(file.size / BYTES_PER_MB).toFixed(1)}MB · 업로드 완료`,
  previewUrl: file.mimeType.startsWith('image/') ? file.uri : undefined,
});

export const useCertificateForm = () => {
  const [pickedFile, setPickedFile] = useState<PickedFile>();
  const [errorMessage, setErrorMessage] = useState<string>();

  const selectFile = (file: PickedFile) => {
    const fileError = getFileError(file);
    setErrorMessage(fileError);
    setPickedFile(fileError ? undefined : file);
  };

  const removeFile = () => setPickedFile(undefined);

  return {
    file: pickedFile && toUploadedFile(pickedFile),
    errorMessage,
    canSubmit: pickedFile !== undefined,
    selectFile,
    removeFile,
  };
};
