/**
 * ReviewWriteScreen - 기본 후기 쓰기 (Figma: 찐빵_UI design_리뷰작성_A / 화면정의서 WRT-02)
 *
 * @description 여러 단계를 한 화면 안에서 차례로 보여 줍니다. 단계마다 필수 값을 채워야 아래 버튼이 켜집니다.
 * - 위쪽 X: 「쓰던 후기를 저장할까요?」를 묻고 나갑니다.
 * - 뒤로 가기(Android 버튼·웹 뒤로 가기): 이전 단계로 돌아가고, 첫 단계에서는 X와 같이 묻습니다.
 * - 이전 단계로 돌아가도 고른 값은 그대로 남습니다.
 *
 * 아직 만들지 않은 것 (아래 TODO)
 * - 1/6 집(지도·주소 검색) 단계
 * - 후기 등록 API, 임시 저장·삭제, 등록 완료 화면(WRT-03)으로 이동
 */
import { useState } from 'react';

import { ScrollView, View } from 'react-native';

import { router } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProgressHeader } from '@/features/review/components/ProgressHeader';
import { BottomCTA } from '@/shared/components/BottomCTA';
import { useLeaveConfirm } from '@/shared/hooks/useLeaveConfirm';

import { ExperienceStep } from './components/ExperienceStep';
import { LeaveReviewDialog } from './components/LeaveReviewDialog';
import { PeriodStep } from './components/PeriodStep';
import { PriceStep } from './components/PriceStep';
import { RecommendStep } from './components/RecommendStep';
import { RoomStep } from './components/RoomStep';
import { usePriceAverage } from './hooks/usePriceAverage';
import { useReviewDraft } from './hooks/useReviewDraft';
import { MIN_EXPERIENCE_ANSWERS } from './types/reviewDraft';

type StepKey = 'room' | 'price' | 'period' | 'experience' | 'recommend';

/** 화면정의서 기준 전체 단계 수 (집 · 방 정보 · 금액 · 거주 시기 · 살아보니 · 추천) */
const TOTAL_STEPS = 6;

// TODO: 1/6 집 단계를 만들면 이 목록 맨 앞에 넣습니다.
const STEPS: { key: StepKey; number: number }[] = [
  { key: 'room', number: 2 },
  { key: 'price', number: 3 },
  { key: 'period', number: 4 },
  { key: 'experience', number: 5 },
  { key: 'recommend', number: 6 },
];

export const ReviewWriteScreen = () => {
  const insets = useSafeAreaInsets();
  const { draft, experienceCount, update, setExperience } = useReviewDraft();
  const priceAverage = usePriceAverage(draft.roomType);
  const [stepIndex, setStepIndex] = useState(0);

  const step = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  const canGoNext: Record<StepKey, boolean> = {
    room: draft.roomType !== undefined,
    price: draft.prices[draft.rentType] !== undefined,
    period: draft.livingPeriod !== undefined,
    experience: experienceCount >= MIN_EXPERIENCE_ANSWERS,
    recommend: draft.rating !== undefined,
  };

  /** 이전 단계가 있으면 그 단계로 가고 true를, 첫 단계면 false를 돌려줍니다. */
  const goToPreviousStep = () => {
    if (stepIndex === 0) return false;
    setStepIndex(stepIndex - 1);
    return true;
  };

  const {
    isConfirmOpen: isLeaveConfirmOpen,
    confirmLeave,
    cancelLeave: handleContinue,
    askBeforeLeave,
  } = useLeaveConfirm(true, { onBack: goToPreviousStep });

  /** 주소로 바로 들어와 돌아갈 화면이 없으면 홈으로 갑니다. */
  const handleClose = () =>
    askBeforeLeave(() => (router.canGoBack() ? router.back() : router.replace('/')));

  const handleSaveAndLeave = () => {
    // TODO: 임시 저장하고 나갑니다. 리뷰 탭 「이어 쓰기」 배너에서 다시 이어 씁니다.
    confirmLeave();
  };

  const handleDiscardAndLeave = () => {
    // TODO: 임시 저장한 후기가 있으면 지우고 나갑니다.
    confirmLeave();
  };

  const handleSubmit = () => {
    // TODO: 후기 등록 API를 연결합니다. 처리 중에는 버튼을 막아 한 번만 보내고,
    // 성공하면 등록 완료 화면(WRT-03)으로, 실패하면 「등록하지 못했어요. 입력한 내용은 그대로 있어요」를 보여 줍니다.
  };

  const handleNext = () => (isLastStep ? handleSubmit() : setStepIndex(stepIndex + 1));

  return (
    <View className="flex-1 bg-surface-white" style={{ paddingTop: insets.top }}>
      <ProgressHeader total={TOTAL_STEPS} step={step.number} onClose={handleClose} />

      {/* 단계가 바뀌면 key로 스크롤을 맨 위로 되돌립니다. */}
      <ScrollView key={step.key} contentContainerClassName="px-16 pb-16 pt-8">
        {step.key === 'room' && <RoomStep draft={draft} onChange={update} />}
        {step.key === 'price' && (
          <PriceStep draft={draft} average={priceAverage} onChange={update} />
        )}
        {step.key === 'period' && <PeriodStep draft={draft} onChange={update} />}
        {step.key === 'experience' && (
          <ExperienceStep draft={draft} selectedCount={experienceCount} onChange={setExperience} />
        )}
        {step.key === 'recommend' && <RecommendStep draft={draft} onChange={update} />}
      </ScrollView>

      <BottomCTA
        primary={{
          text: isLastStep ? '후기 등록하기' : '다음',
          state: canGoNext[step.key] ? 'default' : 'disabled',
          onPress: handleNext,
        }}
      />

      <LeaveReviewDialog
        isOpen={isLeaveConfirmOpen}
        onContinue={handleContinue}
        onDiscard={handleDiscardAndLeave}
        onSave={handleSaveAndLeave}
      />
    </View>
  );
};
