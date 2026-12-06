/**
 * TabItem - 하단 내비게이션의 탭 하나 (Figma: 03 Component/Navigation/tab item)
 *
 * @description props 이름과 값은 Figma variant 그대로입니다.
 * - tab: home / wishlist / review / content / my
 * - state: on(현재 화면) / off
 *
 * @example
 * <TabItem tab="home" state="on" onPress={handlePress} />
 */
import { Pressable, Text } from 'react-native';

import TabContent from '@/assets/icons/tabs/tabContent.svg';
import TabHome from '@/assets/icons/tabs/tabHome.svg';
import TabMy from '@/assets/icons/tabs/tabMy.svg';
import TabReview from '@/assets/icons/tabs/tabReview.svg';
import TabWishlist from '@/assets/icons/tabs/tabWishlist.svg';
import { color } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

export type TabName = 'home' | 'wishlist' | 'review' | 'content' | 'my';
export type TabState = 'on' | 'off';

/** 하단 내비게이션에 놓이는 순서 */
export const TAB_ORDER: TabName[] = ['home', 'wishlist', 'review', 'content', 'my'];

const TAB_CONFIG = {
  home: { label: '홈', Icon: TabHome },
  wishlist: { label: '관심 목록', Icon: TabWishlist },
  review: { label: '리뷰', Icon: TabReview },
  content: { label: '콘텐츠', Icon: TabContent },
  my: { label: 'MY', Icon: TabMy },
} as const;

const ICON_SIZE = 24;

export type TabItemProps = {
  tab: TabName;
  state: TabState;
  onPress?: () => void;
};

export const TabItem = (props: TabItemProps) => {
  const { tab, state, onPress } = props;
  const { label, Icon } = TAB_CONFIG[tab];
  const isOn = state === 'on';

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: isOn }}
      accessibilityLabel={label}
      onPress={onPress}
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.spacing04,
        paddingVertical: spacing.spacing12,
      }}
    >
      <Icon
        width={ICON_SIZE}
        height={ICON_SIZE}
        color={isOn ? color.icon.icPrimary : color.icon.icGrayLight}
      />
      <Text
        numberOfLines={1}
        style={[
          typography.KR_Body_14_SB,
          { color: isOn ? color.text.primary : color.text['04'], textAlign: 'center' },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};
