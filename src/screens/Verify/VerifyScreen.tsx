/**
 * VerifyScreen - 학교 인증 화면 (Figma: 06. 학교 인증, VRF-01 · VRF-02)
 *
 * @description 신입생은 합격증, 재학생은 학교 웹메일로 인증합니다. 방식을 바꿔도 입력한 내용은 남아 있습니다.
 *
 * 입력한 내용이 있는 채로 떠나려 하면 그만둘지 한 번 묻습니다.
 * 제출하면 신입생은 「확인 중」, 재학생은 「인증 완료」 상태가 되고 이전 화면으로 돌아갑니다.
 *
 * 아직 연결하지 않은 것
 * - 인증 신청·확인 API와 신청 완료 토스트: 아래 TODO 자리에 연결합니다.
 */
import { useState } from 'react';

import { KeyboardAvoidingView, Linking, Platform, ScrollView, Text, View } from 'react-native';

import { router } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useSessionStore } from '@/features/auth/store/useSessionStore';
import { VerifyGuideSheet } from '@/features/verify/components/VerifyGuideSheet';
import { type VerifyMethod, VerifyMethodTabs } from '@/features/verify/components/VerifyMethodTabs';
import { AppBar } from '@/shared/components/AppBar';
import { BottomCTA } from '@/shared/components/BottomCTA';
import { LeaveConfirmDialog } from '@/shared/components/LeaveConfirmDialog';
import { useLeaveConfirm } from '@/shared/hooks/useLeaveConfirm';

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
// TODO: 인증번호 확인 API가 돌려주는 학교 이름으로 바꿉니다.
const SAMPLE_SCHOOL_NAME = '경상국립대';

export const VerifyScreen = () => {
  const insets = useSafeAreaInsets();
  const [method, setMethod] = useState<VerifyMethod>('freshman');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const certificate = useCertificateForm();
  const webmail = useWebmailForm();
  const requestSchoolVerify = useSessionStore((state) => state.requestSchoolVerify);
  const completeSchoolVerify = useSessionStore((state) => state.completeSchoolVerify);

  const isFreshman = method === 'freshman';
  const text = METHOD_TEXT[method];
  const { canSubmit } = isFreshman ? certificate : webmail;
  const {
    isConfirmOpen: isLeaveConfirmOpen,
    confirmLeave: handleConfirmLeave,
    cancelLeave: handleCancelLeave,
    leaveWithoutConfirm,
  } = useLeaveConfirm(certificate.hasInput || webmail.hasInput);

  /** 주소로 바로 들어와 돌아갈 화면이 없으면 홈으로 갑니다. */
  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const handleOpenGuide = () => setIsGuideOpen(true);
  const handleCloseGuide = () => setIsGuideOpen(false);
  const handleOpenMailSite = () => Linking.openURL(MAIL_SITE_URL);

  const handleTakePhoto = () => certificate.takePhoto();
  const handlePickFile = () => certificate.pickFile();
  const handleRemoveFile = () => certificate.removeFile();
  const handleSubmit = () => {
    // TODO: 신입생은 합격증 업로드 API, 재학생은 인증번호 확인 API를 연결합니다.
    // 처리 중에는 버튼을 막고, 성공하면 신청 완료 토스트를 띄웁니다.
    if (isFreshman) {
      requestSchoolVerify();
    } else {
      completeSchoolVerify(SAMPLE_SCHOOL_NAME);
    }
    leaveWithoutConfirm(handleBack);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface-white"
      style={{ paddingTop: insets.top }}
    >
      <AppBar depth="2+" titleAlign="center" title="학교 인증" onPressBack={handleBack} />

      <ScrollView keyboardShouldPersistTaps="handled">
        <View className="gap-32 px-16 pb-24 pt-16">
          <View className="gap-8">
            <Text accessibilityRole="header" className="typo-KR_Headline_20_B text-text-01">
              {text.title}
            </Text>
            <Text className="typo-KR_Body_14_R text-text-02">{text.description}</Text>
          </View>

          <View className="gap-24">
            <VerifyMethodTabs value={method} onChange={setMethod} />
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

      <BottomCTA
        primary={{
          text: text.submit,
          state: canSubmit ? 'default' : 'disabled',
          onPress: handleSubmit,
        }}
      />

      <VerifyGuideSheet isOpen={isGuideOpen} onClose={handleCloseGuide} />
      <LeaveConfirmDialog
        isOpen={isLeaveConfirmOpen}
        title="인증을 그만둘까요?"
        onConfirm={handleConfirmLeave}
        onCancel={handleCancelLeave}
      />
    </KeyboardAvoidingView>
  );
};
