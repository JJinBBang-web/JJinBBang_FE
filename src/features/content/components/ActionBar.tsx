/**
 * ActionBar - 콘텐츠 상세 하단 공유·좋아요 (Figma: actionBar)
 *
 * @description 화면 하단에 고정해 씁니다. 하단 안전 영역은 포함하지 않으므로 화면에서 여백을 둡니다.
 * 작성 완료나 다음 단계 이동에는 BottomCTA를 씁니다.
 * - like: on / off
 * - likeCount: 좋아요 수
 *
 * @example
 * <ActionBar like="on" likeCount={152} onPressShare={handleShare} onPressLike={handleLike} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type ActionBarProps = {
  like: 'on' | 'off';
  likeCount: number;
  onPressShare?: () => void;
  onPressLike?: () => void;
};

const ICON_SIZE = 20;
const BUTTON_CLASS_NAME =
  'h-[52px] flex-1 flex-row items-center justify-center gap-4 rounded-12 border border-border-disabled bg-background-white';
const LABEL_CLASS_NAME =
  'font-pretendard text-[15px] font-semibold leading-[22px] tracking-[0.14px] text-text-01';

export const ActionBar = (props: ActionBarProps) => {
  const { like, likeCount, onPressShare, onPressLike } = props;
  const isLiked = like === 'on';

  return (
    <View className="h-[73px] w-full flex-row items-center gap-8 border-t border-divider-01 bg-background-white px-16">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="공유"
        onPress={onPressShare}
        className={BUTTON_CLASS_NAME}
      >
        <Icon name="share" size={ICON_SIZE} />
        <Text className={LABEL_CLASS_NAME}>공유</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`좋아요 ${likeCount}개`}
        accessibilityState={{ selected: isLiked }}
        onPress={onPressLike}
        className={BUTTON_CLASS_NAME}
      >
        <Icon
          name={isLiked ? 'heart-fill' : 'heart'}
          size={ICON_SIZE}
          color={isLiked ? color.icon.favoriteOn : color.icon.icDefault}
        />
        <Text className={LABEL_CLASS_NAME}>{likeCount}</Text>
      </Pressable>
    </View>
  );
};
