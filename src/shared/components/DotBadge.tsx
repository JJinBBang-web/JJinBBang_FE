/**
 * DotBadge - 점 뱃지 (Figma: 03 Component/badge/Dot badge)
 *
 * @description 새 소식이 있다는 표시로 쓰는 작은 주황 점입니다. 6×6 원이고 흰 테두리 1은 크기 안에 포함됩니다.
 * - placement: 붙는 대상에 따라 Figma 가이드 위치에 놓습니다. 대상을 감싼 View 안에 함께 넣어 주세요.
 *   - text: 글자 오른쪽 위에 여백 없이 붙습니다. 점은 글자 묶음의 오른쪽 바깥에 놓여서 레이아웃 폭에는 들어가지 않습니다.
 *     (바깥으로 6 나오니, 넘치는 부분을 자르는 `overflow-hidden` 부모 안에서는 잘릴 수 있습니다)
 *   - button: 버튼의 오른쪽 위입니다. 위로 2, 오른쪽으로 0.5 나옵니다.
 *   - circle: 원형 버튼의 호에 맞춘 오른쪽 위입니다. 지름이 달라져도 호 위에 놓입니다. (지름 44에서 오른쪽 3.5, 위 4)
 * - className: 그 밖의 배치용 클래스(위치·여백). 색·크기는 바꾸지 않습니다.
 *
 * 점만 있어서 화면 낭독기에는 아무것도 읽히지 않습니다. 새 소식이 있다는 말은 붙는 쪽(버튼 등)의 라벨에 넣어 주세요.
 *
 * @example
 * <View>
 *   <Text>찐빵</Text>
 *   <DotBadge placement="text" />
 * </View>
 */
import { View } from 'react-native';

export type DotBadgePlacement = 'text' | 'button' | 'circle';

export type DotBadgeProps = {
  /** 붙는 대상에 맞는 Figma 가이드 위치. 넘기지 않으면 위치를 정하지 않습니다. */
  placement?: DotBadgePlacement;
  /** 배치용 클래스 (위치·여백). 색·크기는 바꾸지 않습니다. */
  className?: string;
};

/**
 * 위치는 모두 대상(감싼 View)의 오른쪽 위 모서리를 기준으로 잡아서 대상 크기가 달라져도 따라갑니다.
 * 값은 Figma 가이드 좌표(점 6×6)에서 구했습니다.
 * - text: 글자 묶음의 오른쪽 끝에서 시작해(left 100%) 맨 위(top 0)에 놓습니다.
 *   (Figma: 글자 28 바로 뒤 x=28, y=0에 점 6×6) 글자 폭이 달라져도 묶음 오른쪽 끝을 따라갑니다.
 * - button: 오른쪽으로 0.5, 위로 2 나옵니다. (Figma 60×32 버튼: x=54.5, y=-2 → 오른쪽 = 60-(54.5+6) = -0.5)
 * - circle: 점의 중심이 원의 호(오른쪽 위 45°)에 놓입니다. 중심은 폭·높이의 14.645% 지점
 *   (= (1-cos45°)/2)이고, 점 크기의 절반(3)만큼 옮겨 중심을 맞춥니다. 지름 44에서 Figma 값(3.5, 4)과 0.5 안쪽으로 같습니다.
 */
const PLACEMENT_STYLE = {
  text: 'absolute left-full top-0',
  button: 'absolute right-[-0.5px] top-[-2px]',
  circle: 'absolute right-[14.645%] top-[14.645%] translate-x-[3px] translate-y-[-3px]',
} as const;

export const DotBadge = (props: DotBadgeProps) => {
  const { placement, className } = props;
  const placementStyle = placement ? PLACEMENT_STYLE[placement] : '';

  return (
    <View
      className={`size-[6px] rounded-full border border-icon-icWhite bg-icon-icPrimary ${placementStyle} ${className ?? ''}`}
    />
  );
};
