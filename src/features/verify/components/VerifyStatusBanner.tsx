/**
 * VerifyStatusBanner - 학교 인증 진행 상태 안내 (Figma: verifyStatusBanner)
 *
 * @description
 * - status: reviewing(진행 중) / rejected(반려) / completed(완료)
 * - 제목, 색, 버튼 문구는 status에 따라 정해지고, 설명만 화면에서 넘깁니다. (예: 반려 사유, 확인 예정 시각)
 * - 시안의 '지연' 상태는 전용 색 토큰과 모래시계 아이콘이 저장소에 추가되면 넣습니다.
 *
 * @example
 * <VerifyStatusBanner status="rejected" description="문자로 받은 합격 안내 캡처는 안 돼요"
 *   onPressAction={handleVerifyAgain} onClose={handleCloseBanner} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Button } from '@/shared/components/Button';
import { Icon, type IconName } from '@/shared/components/Icon';

export type VerifyStatus = 'reviewing' | 'rejected' | 'completed';

export type VerifyStatusBannerProps = {
  status: VerifyStatus;
  description: string;
  onPressAction?: () => void;
  onClose: () => void;
};

type StatusContent = {
  title: string;
  titleColor: string;
  descriptionColor: string;
  background: string;
  icon: IconName;
  iconColor: string;
  actionText?: string;
};

const STATUS_CONTENT: Record<VerifyStatus, StatusContent> = {
  reviewing: {
    title: '학교 인증을 확인하고 있어요',
    titleColor: 'text-text-01',
    descriptionColor: 'text-text-02',
    background: 'bg-surface-informationSubtle',
    icon: 'clock-fill',
    iconColor: color.icon.icInformation,
  },
  rejected: {
    title: '학교 인증이 반려됐어요',
    titleColor: 'text-text-danger',
    descriptionColor: 'text-text-01',
    background: 'bg-surface-dangerSubtle',
    icon: 'circleClose-fill',
    iconColor: color.icon.icError,
    actionText: '다시 인증하기',
  },
  completed: {
    title: '학교 인증이 끝났어요',
    titleColor: 'text-text-01',
    descriptionColor: 'text-text-02',
    background: 'bg-surface-successSubtle',
    icon: 'circleCheck-fill',
    iconColor: color.icon.icSuccess,
    actionText: '리뷰 보기',
  },
};

export const VerifyStatusBanner = (props: VerifyStatusBannerProps) => {
  const { status, description, onPressAction, onClose } = props;
  const content = STATUS_CONTENT[status];

  return (
    <View className={`flex-row gap-10 rounded-10 py-[14px] pl-[14px] pr-12 ${content.background}`}>
      <View className="pt-4">
        <Icon name={content.icon} size={20} color={content.iconColor} />
      </View>

      <View className="flex-1 gap-2">
        <Text className={`typo-KR_Body_14_SB ${content.titleColor}`}>{content.title}</Text>
        <Text className={`typo-KR_Body_12_R ${content.descriptionColor}`}>{description}</Text>
        {content.actionText ? (
          <Button
            size="small"
            type="secondary"
            text={content.actionText}
            rightIcon={<Icon name="chevron-right-16" size={16} />}
            onPress={onPressAction}
            className="mt-6 self-start"
            style={{ backgroundColor: color.surface.white }}
          />
        ) : null}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="안내 닫기"
        hitSlop={12}
        onPress={onClose}
        className="self-start"
      >
        <Icon name="close" size={20} color={color.icon.icGray} />
      </Pressable>
    </View>
  );
};
