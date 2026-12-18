/**
 * Tooltip - 툴팁 (Figma: 03 Component/tooltip/tooltip)
 *
 * @description 검정 말풍선입니다. 현재는 말꼬리가 아래 가운데에 있는 형태만 구현했습니다.
 * (Figma의 말꼬리 방향 8가지와 왼쪽 아이콘은 필요할 때 추가합니다.)
 * - text: 문구
 * - highlightText: 문구 뒤에 주황색으로 강조해 이어 붙일 글자 (선택)
 * - onClose: 넘기면 오른쪽에 닫기(X)가 보입니다 (Figma의 Show close)
 *
 * 위치는 지정하지 않습니다. 화면에서 absolute 등으로 배치하세요.
 *
 * @example
 * <Tooltip text="리뷰 쓰면 최대 " highlightText="25000원!" onClose={handleCloseTooltip} />
 */
import { Pressable, Text, View } from 'react-native';

import TooltipTail from '@/assets/icons/shared/tooltipTail.svg';
import { color } from '@/constants/colors';

import { Icon } from './Icon';

export type TooltipProps = {
  text: string;
  highlightText?: string;
  onClose?: () => void;
};

const TAIL_WIDTH = 10.3923;
const TAIL_HEIGHT = 7;

export const Tooltip = (props: TooltipProps) => {
  const { text, highlightText, onClose } = props;

  return (
    <View className="items-center">
      <View className="flex-row items-center justify-center gap-4 rounded-6 bg-surface-black px-12 py-6">
        <Text className="typo-KR_Body_12_R text-text-white">
          {text}
          {highlightText ? <Text className="text-text-primary">{highlightText}</Text> : null}
        </Text>
        {onClose ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="닫기"
            hitSlop={8}
            onPress={onClose}
          >
            <Icon name="close" size={16} color={color.icon.icWhite} />
          </Pressable>
        ) : null}
      </View>
      {/* 말꼬리: 원본 도형은 위쪽을 가리켜서 세로로 뒤집어 아래를 향하게 합니다. 높이 9는 Figma 슬롯 크기. */}
      <View className="h-[9px]">
        <TooltipTail
          width={TAIL_WIDTH}
          height={TAIL_HEIGHT}
          style={{ transform: [{ scaleY: -1 }] }}
        />
      </View>
    </View>
  );
};
