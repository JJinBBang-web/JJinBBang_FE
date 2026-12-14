/**
 * CountBadge - 개수 배지 (Figma: 03 Component/badge/Count badge)
 *
 * @description 알림 개수 같은 숫자를 주황 원형으로 보여줍니다. 높이 16, 한 자리 숫자는 16×16 원입니다.
 * `max`를 넘으면 `99+`처럼 표시합니다.
 * - placement="icon": 아이콘 위에 겹칠 때의 위치입니다. 배지의 왼쪽 끝을 아이콘 상자의 오른쪽 끝에서
 *   7만큼 안쪽에, 위로 4 나오게 놓습니다. 글자 수와 상관없이 한 가지 규칙입니다.
 *   배지가 오른쪽으로 자라므로 아이콘 밖으로 나오는 길이는 한 자리 9, `99+` 약 18입니다.
 *   아이콘을 감싼 24×24 상자 안에 함께 넣어 주세요.
 * - className: 그 밖의 배치용 클래스(위치·여백). 색·크기는 바꾸지 않습니다.
 *
 * @example
 * <View className="size-[24px]">
 *   <Icon name="bell" size={24} />
 *   <CountBadge count={2} placement="icon" />
 * </View>
 */
import { Text, View } from 'react-native';

export type CountBadgePlacement = 'icon';

export type CountBadgeProps = {
  count: number;
  /** 이 값을 넘으면 `{max}+`로 표시. 기본 99 */
  max?: number;
  /** 아이콘 위에 겹칠 때 Figma 가이드 위치에 놓습니다. */
  placement?: CountBadgePlacement;
  /** 배치용 클래스 (위치·여백). 색·크기는 바꾸지 않습니다. */
  className?: string;
};

/**
 * placement="icon" 위치. 감싼 아이콘 상자의 오른쪽 끝(left 100%)에서 7만큼 안쪽으로 당겨 왼쪽 끝을 놓고,
 * 위로 4 올립니다. 값은 컴포넌트 전용이라 임의값으로 둡니다.
 */
const PLACEMENT_STYLE = {
  icon: 'absolute left-full ml-[-11px] top-[-4px]',
} as const;

export const CountBadge = (props: CountBadgeProps) => {
  const { count, max = 99, placement, className } = props;
  const label = count > max ? `${max}+` : String(count);
  const placementStyle = placement ? PLACEMENT_STYLE[placement] : '';

  return (
    <View
      className={`h-[16px] min-w-[16px] items-center justify-center rounded-full bg-icon-icPrimary px-4 ${placementStyle} ${className ?? ''}`}
    >
      <Text numberOfLines={1} className="typo-KR_Body_10_SB text-center text-text-white">
        {label}
      </Text>
    </View>
  );
};
