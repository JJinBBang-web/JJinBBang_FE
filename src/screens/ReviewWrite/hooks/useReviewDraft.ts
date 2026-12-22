/**
 * useReviewDraft - 기본 후기 단계에서 고른 값을 모아 두는 훅 (화면정의서 WRT-02)
 *
 * @description 단계를 오가도 값이 남도록 화면 하나에서 들고 있습니다.
 * update로 값을 바꾸고, setExperience로 살아보니 항목 하나의 O·X를 바꿉니다.
 * TODO: 쓰다 나갈 때 임시 저장(7일 보관)과 이어 쓰기는 저장 방식이 정해지면 연결합니다.
 *
 * @example
 * const { draft, update } = useReviewDraft();
 * update({ roomType: '원룸' });
 */
import { useState } from 'react';

import type { OxValue } from '@/features/review/components/OxQuestionRow';
import type { ExperienceItem, ReviewDraft } from '@/screens/ReviewWrite/types/reviewDraft';

const INITIAL_DRAFT: ReviewDraft = { rentType: 'monthly', prices: {}, experiences: {} };

export const useReviewDraft = () => {
  const [draft, setDraft] = useState<ReviewDraft>(INITIAL_DRAFT);

  const update = (values: Partial<Omit<ReviewDraft, 'experiences'>>) =>
    setDraft((prev) => ({ ...prev, ...values }));

  const setExperience = (item: ExperienceItem, value: OxValue | undefined) =>
    setDraft((prev) => {
      const experiences = { ...prev.experiences };
      if (value) experiences[item] = value;
      else delete experiences[item];
      return { ...prev, experiences };
    });

  return {
    draft,
    experienceCount: Object.keys(draft.experiences).length,
    update,
    setExperience,
  };
};
