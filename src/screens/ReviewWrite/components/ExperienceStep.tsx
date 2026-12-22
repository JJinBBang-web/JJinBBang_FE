/**
 * ExperienceStep - 살아보니 단계 (Figma: 리뷰작성_A_05 / 화면정의서 WRT-02-5)
 *
 * @description 15개 항목 중 아는 것만 O·X로 고릅니다. 3개 이상 고르면 「다음」이 켜지고, 저절로 넘어가지는 않습니다.
 * 고른 수가 바뀌면 화면 읽기 프로그램이 「N개 선택됨」을 알려 줍니다.
 *
 * @example
 * <ExperienceStep draft={draft} selectedCount={experienceCount} onChange={setExperience} />
 */
import { Text, View } from 'react-native';

import { OxQuestionRow, type OxValue } from '@/features/review/components/OxQuestionRow';
import {
  EXPERIENCE_GROUPS,
  type ExperienceItem,
  type ReviewDraft,
} from '@/screens/ReviewWrite/types/reviewDraft';

import { StepTitle } from './StepTitle';

export type ExperienceStepProps = {
  draft: ReviewDraft;
  selectedCount: number;
  onChange: (item: ExperienceItem, value: OxValue | undefined) => void;
};

export const ExperienceStep = (props: ExperienceStepProps) => {
  const { draft, selectedCount, onChange } = props;

  return (
    <View className="gap-24">
      <StepTitle
        title={['', '살아보니', ' 어땠어요?']}
        description={'아는 것만 3개 이상 골라주세요.\n3개가 되면 아래 [다음]이 켜지고, 더 골라도 돼요.'}
      />
      <Text accessibilityLiveRegion="polite" aria-live="polite" className="absolute h-0 w-0 opacity-0">
        {`${selectedCount}개 선택됨`}
      </Text>

      {EXPERIENCE_GROUPS.map((group) => (
        <View key={group.title} className="gap-4">
          <Text accessibilityRole="header" className="typo-KR_Body_16_SB text-text-02">
            {group.title}
          </Text>
          {group.items.map((item) => (
            <OxQuestionRow
              key={item}
              label={item}
              value={draft.experiences[item]}
              onChange={(value) => onChange(item, value)}
            />
          ))}
        </View>
      ))}
    </View>
  );
};
