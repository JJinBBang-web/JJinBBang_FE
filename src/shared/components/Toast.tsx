/**
 * Toast - 짧은 안내 메시지 (Figma: 03 Component/toast notfication/toast)
 *
 * @description 결과나 상태를 잠깐 알려 줍니다. 모양만 담당하므로 띄우는 위치와 사라지는 시간은 화면에서 정합니다.
 * 한 번에 하나만, 하단 탭이나 CTA 버튼을 가리지 않게 배치합니다. 너비는 부모에 맞춰 늘어납니다.
 * - type: success / error / information / warning
 *
 * @example
 * <Toast type="success" message="후기가 등록됐어요." />
 */
import { Text, View } from 'react-native';

import { color, palette } from '@/constants/colors';
import { shadows } from '@/constants/shadows';

import { Icon, type IconName } from './Icon';

export type ToastType = 'success' | 'error' | 'information' | 'warning';

export type ToastProps = {
  type: ToastType;
  message: string;
};

type ToastAppearance = {
  container: string;
  text: string;
  icon: IconName;
  iconColor: string;
};

const APPEARANCE: Record<ToastType, ToastAppearance> = {
  success: {
    container: 'bg-surface-successSubtle',
    text: 'text-text-success',
    icon: 'circleCheck-fill',
    iconColor: color.icon.icSuccess,
  },
  error: {
    container: 'bg-surface-dangerSubtle',
    text: 'text-text-danger',
    icon: 'circleClose-fill',
    iconColor: color.icon.icError,
  },
  information: {
    container: 'bg-surface-informationSubtle',
    text: 'text-text-information',
    icon: 'circleInfo-fill',
    iconColor: color.icon.icInformation,
  },
  warning: {
    container: 'bg-surface-warningSubtle',
    text: 'text-text-warning',
    icon: 'triangleExclamation-fill',
    iconColor: palette.warning[500], // Figma에 아이콘 용도 토큰이 없습니다.
  },
};

const ICON_SIZE = 18;

export const Toast = (props: ToastProps) => {
  const { type, message } = props;
  const { container, text, icon, iconColor } = APPEARANCE[type];

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className={`w-full flex-row items-center justify-center gap-6 rounded-8 p-10 ${container}`}
      style={shadows.raised}
    >
      <Icon name={icon} size={ICON_SIZE} color={iconColor} />
      <Text className={`typo-KR_Body_14_R shrink ${text}`}>{message}</Text>
    </View>
  );
};
