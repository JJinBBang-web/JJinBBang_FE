/**
 * VerifyNotificationItem - 학교 인증 결과 알림 한 줄 (Figma: notificationItem)
 *
 * @description
 * - state: pass(인증 성공) / fail(인증 실패, 다시 인증하기 버튼 표시)
 * - view: unread(읽지 않음, 연한 주황 배경과 점) / read(읽음)
 * - 시안의 request(중개사 평가 요청)는 공통 칩이 추가되면 넣습니다.
 *
 * @example
 * <VerifyNotificationItem state="fail" view="unread" title="학교 인증이 반려됐어요" time="1시간 전"
 *   description="합격 문구가 보이지 않아요" onPressRetry={handleVerifyAgain} />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Button } from '@/shared/components/Button';
import { Icon } from '@/shared/components/Icon';

export type VerifyNotificationItemProps = {
  state: 'pass' | 'fail';
  view: 'read' | 'unread';
  title: string;
  time: string;
  description: string;
  onPressRetry?: () => void;
};

const STATE_ICON = {
  pass: { name: 'verifiedCheck-fill', color: color.icon.icSuccess },
  fail: { name: 'circleClose-fill', color: color.icon.icError },
} as const;

export const VerifyNotificationItem = (props: VerifyNotificationItemProps) => {
  const { state, view, title, time, description, onPressRetry } = props;
  const isUnread = view === 'unread';

  return (
    <View
      className={`flex-row gap-10 p-16 ${isUnread ? 'bg-surface-primarySubtler' : 'bg-background-white'}`}
    >
      <Icon name={STATE_ICON[state].name} color={STATE_ICON[state].color} />

      <View className="flex-1 gap-10">
        <View>
          <View className="flex-row items-center gap-8">
            <Text numberOfLines={1} className="typo-KR_Headline_16_B shrink text-text-01">
              {title}
            </Text>
            <Text className="typo-KR_Body_12_R shrink-0 text-text-03">{time}</Text>
          </View>
          <Text className="typo-KR_Body_14_R text-text-02">{description}</Text>
        </View>

        {state === 'fail' ? (
          <Button
            size="small"
            type="outline"
            text="다시 인증하기"
            onPress={onPressRetry}
            className="self-start"
          />
        ) : null}
      </View>

      {isUnread ? (
        <View
          accessibilityLabel="읽지 않음"
          className="h-8 w-8 rounded-full bg-surface-primary"
        />
      ) : null}
    </View>
  );
};
