/**
 * Accordion - 제목을 누르면 내용이 펼쳐지는 항목 (Figma: 03 Component/accordion/accordion)
 *
 * @description 자주 묻는 질문처럼 긴 내용을 접어 둘 때 사용합니다. 처음에는 닫혀 있습니다.
 * - hasQuestionMark: 제목 왼쪽의 "Q" 표시 여부
 *
 * @example
 * <Accordion title="후기는 언제 공개되나요?" content="검수가 끝나면 바로 공개됩니다." />
 */
import { useState } from 'react';

import { Pressable, Text, View } from 'react-native';

import { Icon } from './Icon';

export type AccordionProps = {
  title: string;
  content: string;
  hasQuestionMark?: boolean;
};

export const Accordion = (props: AccordionProps) => {
  const { title, content, hasQuestionMark = true } = props;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        aria-expanded={isOpen}
        onPress={() => setIsOpen(!isOpen)}
        className="min-h-[52px] flex-row items-center bg-background-white py-4"
      >
        {hasQuestionMark ? (
          // 시안의 굵기(Medium)는 글자 토큰에 없어 따로 지정합니다.
          <Text
            className="typo-KR_Headline_20_B w-[44px] text-center text-text-primary"
            style={{ fontWeight: '500' }}
          >
            Q
          </Text>
        ) : null}
        <Text className="typo-KR_Headline_16_B flex-1 text-text-01">{title}</Text>
        <View className="w-[44px] items-center">
          <Icon name={isOpen ? 'chevron-up-24' : 'chevron-down-24'} />
        </View>
      </Pressable>

      {isOpen ? (
        <View className="rounded-12 bg-background-graySubtler px-16 py-12">
          <Text className="typo-KR_Body_14_R text-text-02">{content}</Text>
        </View>
      ) : null}
    </View>
  );
};
