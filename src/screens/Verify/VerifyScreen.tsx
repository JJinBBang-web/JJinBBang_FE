/**
 * VerifyScreen - 학교 인증 화면 (Figma: 06. 학교 인증, VRF-01 · VRF-02)
 *
 * @description 신입생은 합격증, 재학생은 학교 웹메일로 인증합니다. 방식을 바꿔도 입력한 내용은 남아 있습니다.
 *
 * 아직 연결하지 않은 것
 * - 상단 앱 바, 하단 버튼 영역, 이탈 확인 다이얼로그, 토스트: 공통 컴포넌트가 추가되면 넣습니다.
 * - 카메라·파일 선택, 인증 신청·확인 API: 아래 TODO 자리에 연결합니다.
 */
import { useState } from 'react';

import { KeyboardAvoidingView, Linking, Platform, ScrollView, Text, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { VerifyGuideSheet } from '@/features/verify/components/VerifyGuideSheet';
import { type VerifyMethod, VerifyMethodTabs } from '@/features/verify/components/VerifyMethodTabs';
import { Button } from '@/shared/components/Button';

import { CertificateForm } from './components/CertificateForm';
import { WebmailForm } from './components/WebmailForm';
import { useCertificateForm } from './hooks/useCertificateForm';
import { useWebmailForm } from './hooks/useWebmailForm';

const METHOD_TEXT: Record<VerifyMethod, { title: string; description: string; submit: string }> = {
  freshman: {
    title: '합격증으로\n학교를 인증해 주세요',
    description: '확인되면 우리 학교 후기를 블러 없이 전체 볼 수 있어요',
    submit: '제출하기',
  },
  enrolled: {
    title: '학교 웹메일로\n인증해 주세요',
    description: '인증번호만 입력하면 바로 끝나요',
    submit: '인증 완료하기',
  },
};

// TODO: 학교별 주소가 정해지면 바꿉니다. 지금은 v1에서 쓰던 경상국립대 주소입니다.
const MAIL_SITE_URL = 'https://zm908.mailplug.com/member/login?host_domain=gnu.ac.kr&t=1758267300';

export const VerifyScreen = () => {
  const insets = useSafeAreaInsets();
  const [method, setMethod] = useState<VerifyMethod>('freshman');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const certificate = useCertificateForm();
  const webmail = useWebmailForm();

  const isFreshman = method === 'freshman';
  const text = METHOD_TEXT[method];
  const { canSubmit } = isFreshman ? certificate : webmail;

  const handleOpenGuide = () => setIsGuideOpen(true);
  const handleCloseGuide = () => setIsGuideOpen(false);
  const handleOpenMailSite = () => Linking.openURL(MAIL_SITE_URL);

  const handleTakePhoto = () => {
    // TODO: 카메라 라이브러리를 추가한 뒤 찍은 사진을 certificate.selectFile로 넘깁니다.
  };
  const handlePickFile = () => {
    // TODO: 파일 선택 라이브러리를 추가한 뒤 고른 파일을 certificate.selectFile로 넘깁니다.
  };
  const handleRemoveFile = () => certificate.removeFile();
  const handleSubmit = () => {
    // TODO: 신입생은 합격증 업로드 API, 재학생은 인증번호 확인 API를 연결합니다.
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface-white"
      style={{ paddingTop: insets.top }}
    >
      {/* TODO: 공통 앱 바("학교 인증", 뒤로 가기)가 들어갈 자리 */}
      <View className="h-[56px]" />

      <ScrollView keyboardShouldPersistTaps="handled">
        <View className="gap-32 px-16 pb-24 pt-16">
          <View className="gap-8">
            <Text accessibilityRole="header" className="typo-KR_Headline_20_B text-text-01">
              {text.title}
            </Text>
            <Text className="typo-KR_Body_14_R text-text-02">{text.description}</Text>
          </View>

          <View className="gap-24">
            <VerifyMethodTabs selectedMethod={method} onSelect={setMethod} />
            {isFreshman ? (
              <CertificateForm
                file={certificate.file}
                errorMessage={certificate.errorMessage}
                onPressCamera={handleTakePhoto}
                onPressPick={handlePickFile}
                onRemove={handleRemoveFile}
                onPressGuide={handleOpenGuide}
              />
            ) : (
              <WebmailForm {...webmail} onPressApplyMail={handleOpenMailSite} />
            )}
          </View>
        </View>
      </ScrollView>

      <View className="px-16 pt-12" style={{ paddingBottom: insets.bottom + 12 }}>
        <Button
          size="xlarge"
          type="primary"
          text={text.submit}
          state={canSubmit ? 'default' : 'disabled'}
          onPress={handleSubmit}
          className="w-full"
        />
      </View>

      <VerifyGuideSheet isOpen={isGuideOpen} onClose={handleCloseGuide} />
    </KeyboardAvoidingView>
  );
};
