/**
 * VerifyChip - 학교 인증 여부를 보여주는 작은 표시 (Figma: verifyChip)
 *
 * @description
 * - status: unverified(미인증) / reviewing(검수 중) / verified(인증 완료)
 *
 * @example
 * <VerifyChip status="verified" label="경상국립대 인증 완료" />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type VerifyChipStatus = 'unverified' | 'reviewing' | 'verified';

export type VerifyChipProps = {
  status: VerifyChipStatus;
  label: string;
};

const STATUS_STYLE = {
  unverified: {
    background: 'bg-surface-graySubtle',
    text: 'text-text-02',
    icon: 'circleExclamation',
    iconColor: color.icon.icGrayDark,
  },
  reviewing: {
    background: 'bg-surface-informationSubtle',
    text: 'text-text-information',
    icon: 'clock',
    iconColor: color.icon.icInformation,
  },
  verified: {
    background: 'bg-surface-successSubtle',
    text: 'text-text-success',
    icon: 'verifiedCheck',
    iconColor: color.icon.icSuccess,
  },
} as const;

export const VerifyChip = (props: VerifyChipProps) => {
  const { status, label } = props;
  const { background, text, icon, iconColor } = STATUS_STYLE[status];

  return (
    <View
      className={`flex-row items-center gap-[3px] self-start rounded-4 px-6 py-2 ${background}`}
    >
      <Icon name={icon} size={12} color={iconColor} />
      <Text className={`typo-KR_Body_12_SB ${text}`}>{label}</Text>
    </View>
  );
};
