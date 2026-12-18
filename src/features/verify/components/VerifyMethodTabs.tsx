/**
 * VerifyMethodTabs - 학교 인증 방식 고르기 (Figma: verifyMethodTab)
 *
 * @description
 * - freshman: 신입생 인증 (합격증 사진)
 * - enrolled: 재학생 인증 (학교 메일)
 *
 * @example
 * <VerifyMethodTabs selectedMethod={method} onSelect={setMethod} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon, type IconName } from '@/shared/components/Icon';

export type VerifyMethod = 'freshman' | 'enrolled';

export type VerifyMethodTabsProps = {
  selectedMethod: VerifyMethod;
  onSelect: (method: VerifyMethod) => void;
};

const METHODS: { method: VerifyMethod; label: string; icon: IconName }[] = [
  { method: 'freshman', label: '신입생 인증', icon: 'certificate' },
  { method: 'enrolled', label: '재학생 인증', icon: 'mail' },
];

const TAB_STYLE = {
  on: 'border-[1.5px] border-border-primary bg-surface-primarySubtler',
  off: 'border border-border-disabled bg-background-white',
} as const;

export const VerifyMethodTabs = (props: VerifyMethodTabsProps) => {
  const { selectedMethod, onSelect } = props;

  return (
    <View accessibilityRole="tablist" className="flex-row gap-8">
      {METHODS.map(({ method, label, icon }) => {
        const isSelected = method === selectedMethod;

        return (
          <Pressable
            key={method}
            accessibilityRole="tab"
            accessibilityLabel={label}
            aria-selected={isSelected}
            onPress={() => onSelect(method)}
            className={`h-[72px] flex-1 items-center justify-center gap-4 rounded-12 ${isSelected ? TAB_STYLE.on : TAB_STYLE.off}`}
          >
            <Icon
              name={icon}
              size={22}
              color={isSelected ? color.icon.icPrimary : color.icon.icGray}
            />
            <Text
              className={
                isSelected
                  ? 'typo-KR_Body_14_SB text-text-primary'
                  : 'typo-KR_Body_14_R text-text-02'
              }
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
