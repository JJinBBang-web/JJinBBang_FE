/**
 * TermsRow - 약관 동의 한 줄 (Figma: termsRow)
 *
 * @description
 * - type: all(전체 동의, 강조된 배경) / item(약관 하나)
 * - onPressDetail: 넘기면 오른쪽에 약관 전문을 여는 화살표가 나타납니다.
 * - isPartiallyAgreed: 전체 동의 줄에서 일부만 동의했을 때. 모양은 그대로이고 화면 읽기 프로그램이 「일부 선택됨」으로 읽습니다.
 *
 * @example
 * <TermsRow type="all" label="전체 동의하기" isAgreed={isAllAgreed} onToggle={handleToggleAll} />
 * <TermsRow type="item" label="[필수] 이용약관 동의" isAgreed={isServiceAgreed}
 *   onToggle={handleToggleService} onPressDetail={handleOpenServiceTerms} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type TermsRowType = 'all' | 'item';

export type TermsRowProps = {
  type: TermsRowType;
  label: string;
  isAgreed: boolean;
  isPartiallyAgreed?: boolean;
  onToggle: () => void;
  onPressDetail?: () => void;
};

const TYPE_STYLE = {
  all: {
    container: 'h-[56px] rounded-12 bg-surface-primarySubtler',
    label: 'typo-KR_Body_16_SB',
    iconSize: 24,
  },
  item: { container: 'h-[44px]', label: 'typo-KR_Body_14_R', iconSize: 22 },
} as const;

/** 화면 읽기 프로그램에 알릴 체크 상태. 일부만 동의했으면 'mixed'(일부 선택됨)입니다. */
const getCheckedState = (isAgreed: boolean, isPartiallyAgreed: boolean) => {
  if (isAgreed) return true;
  return isPartiallyAgreed ? 'mixed' : false;
};

export const TermsRow = (props: TermsRowProps) => {
  const { type, label, isAgreed, isPartiallyAgreed = false, onToggle, onPressDetail } = props;
  const { container, label: labelStyle, iconSize } = TYPE_STYLE[type];

  return (
    <View className={`flex-row items-center gap-10 px-16 ${container}`}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={label}
        aria-checked={getCheckedState(isAgreed, isPartiallyAgreed)}
        onPress={onToggle}
        className="h-full flex-1 flex-row items-center gap-10"
      >
        {isAgreed ? (
          <Icon name="circleCheck-fill" size={iconSize} color={color.icon.icPrimary} />
        ) : (
          <Icon name="circleCheck" size={iconSize} color={color.icon.icDisabled} />
        )}
        <Text numberOfLines={1} className={`shrink text-text-01 ${labelStyle}`}>
          {label}
        </Text>
      </Pressable>

      {onPressDetail ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${label} 내용 보기`}
          hitSlop={12}
          onPress={onPressDetail}
        >
          <Icon name="chevron-right-20" size={18} color={color.icon.icGray} />
        </Pressable>
      ) : null}
    </View>
  );
};
