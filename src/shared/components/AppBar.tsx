/**
 * AppBar - 상단 앱 바 (Figma: 03 Component/Navigation/App bar)
 *
 * @description 높이 56 · 좌우 여백 16 · 간격 8의 상단 바입니다. props 이름과 값은 Figma variant를 따릅니다.
 * - depth: 1(탭 첫 화면, 왼쪽에 찐빵 로고 · 제목 20 Bold) / 2+(하위 화면, 왼쪽에 뒤로가기 · 제목 18 SemiBold). 기본 1
 * - titleAlign: left / center. center는 depth=2+에서만 씁니다. 왼쪽·오른쪽 중 넓은 쪽에 맞춰 양옆을 같은 너비로 두어
 *   제목이 화면 가운데에 옵니다. (Figma의 measurement 레이어와 같은 방식)
 * - title: 제목. 길면 한 줄로 말줄임합니다.
 * - onPressBack: depth=2+ 뒤로가기 버튼을 눌렀을 때
 * - leading: 왼쪽 기본 내용(로고·뒤로가기)을 바꿀 때만 넘깁니다. hasLeading={false}면 왼쪽을 비웁니다.
 * - actions: 오른쪽 내용. `AppBarIconAction`(아이콘 24, 개수 배지) · `AppBarTextAction`(예: 건너뛰기)을 넣습니다. 간격 8
 * 상태바(노치) 영역은 포함하지 않으므로, 화면에서 safe area 위쪽 여백을 먼저 두세요.
 *
 * @example
 * <AppBar title="홈" actions={<AppBarIconAction icon="bell" accessibilityLabel="알림" badgeCount={2} onPress={handleOpenAlarm} />} />
 * <AppBar depth="2+" title="리뷰 상세" onPressBack={router.back} />
 * <AppBar depth="2+" titleAlign="center" title="학교 인증" onPressBack={router.back}
 *   actions={<AppBarTextAction text="건너뛰기" onPress={handleSkip} />} />
 */
import { type ReactNode, useState } from 'react';

import { type LayoutChangeEvent, Pressable, Text, View } from 'react-native';

import LogoJjinbbang from '@/assets/icons/shared/logoJjinbbang.svg';
import { color } from '@/constants/colors';

import { CountBadge } from './CountBadge';
import { Icon, type IconName } from './Icon';

export type AppBarDepth = '1' | '2+';
export type AppBarTitleAlign = 'left' | 'center';

export type AppBarProps = {
  depth?: AppBarDepth;
  titleAlign?: AppBarTitleAlign;
  title?: string;
  onPressBack?: () => void;
  leading?: ReactNode;
  hasLeading?: boolean;
  actions?: ReactNode;
  /** 바깥 배치용 클래스. 색·높이는 바꾸지 않습니다. */
  className?: string;
};

const ICON_SIZE = 24;
const LOGO_WIDTH = 37.78;
const LOGO_HEIGHT = 20;

const TITLE_STYLE: Record<AppBarDepth, string> = {
  '1': 'typo-KR_Headline_20_B',
  '2+': 'typo-KR_Body_18_SB',
};

const BackButton = (props: { onPress?: () => void }) => (
  <Pressable accessibilityRole="button" accessibilityLabel="뒤로 가기" hitSlop={10} onPress={props.onPress}>
    <Icon name="arrow-left-24" size={ICON_SIZE} color={color.icon.icDefault} />
  </Pressable>
);

export const AppBar = (props: AppBarProps) => {
  const {
    depth = '1',
    titleAlign = 'left',
    title,
    onPressBack,
    leading,
    hasLeading = true,
    actions,
    className = '',
  } = props;

  const [sideWidth, setSideWidth] = useState({ leading: 0, actions: 0 });
  const isCenter = titleAlign === 'center';

  const defaultLeading =
    depth === '1' ? (
      <LogoJjinbbang width={LOGO_WIDTH} height={LOGO_HEIGHT} accessibilityLabel="찐빵" />
    ) : (
      <BackButton onPress={onPressBack} />
    );
  const leadingContent = hasLeading ? (leading ?? defaultLeading) : null;

  /** 가운데 정렬일 때 양옆을 넓은 쪽 너비로 맞춥니다. */
  const sideMinWidth = isCenter ? Math.max(sideWidth.leading, sideWidth.actions) : undefined;
  const handleLayout = (side: 'leading' | 'actions') => (event: LayoutChangeEvent) => {
    if (!isCenter) return;
    const { width } = event.nativeEvent.layout;
    setSideWidth((prev) => (prev[side] === width ? prev : { ...prev, [side]: width }));
  };

  return (
    <View
      className={`h-[56px] flex-row items-center gap-8 bg-background-white px-16 ${className}`}
    >
      {/* 왼쪽이 비면 간격 8이 남지 않게 자리를 없앱니다. 가운데 정렬은 양옆 너비를 맞춰야 해서 남겨 둡니다. */}
      {leadingContent || isCenter ? (
        <View style={{ minWidth: sideMinWidth }}>
          <View className="flex-row items-center self-start" onLayout={handleLayout('leading')}>
            {leadingContent}
          </View>
        </View>
      ) : null}
      <View className="flex-1 flex-row items-center">
        {title ? (
          <Text
            accessibilityRole="header"
            numberOfLines={1}
            className={`flex-1 ${TITLE_STYLE[depth]} text-text-01 ${isCenter ? 'text-center' : ''}`}
          >
            {title}
          </Text>
        ) : null}
      </View>
      <View className="items-end" style={{ minWidth: sideMinWidth }}>
        <View className="flex-row items-center gap-8" onLayout={handleLayout('actions')}>
          {actions}
        </View>
      </View>
    </View>
  );
};

export type AppBarIconActionProps = {
  icon: IconName;
  accessibilityLabel: string;
  /** 넘기면 아이콘 오른쪽 위에 개수 배지가 보입니다. */
  badgeCount?: number;
  onPress?: () => void;
};

/** App bar 오른쪽 아이콘 버튼 (Figma action1 · action2, 아이콘 24) */
export const AppBarIconAction = (props: AppBarIconActionProps) => {
  const { icon, accessibilityLabel, badgeCount, onPress } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={badgeCount ? `${accessibilityLabel}, ${badgeCount}개` : accessibilityLabel}
      hitSlop={8}
      onPress={onPress}
      className="h-24 w-24"
    >
      <Icon name={icon} size={ICON_SIZE} color={color.icon.icDefault} />
      {badgeCount ? <CountBadge count={badgeCount} placement="icon" /> : null}
    </Pressable>
  );
};

export type AppBarTextActionProps = {
  text: string;
  onPress?: () => void;
};

/** App bar 오른쪽 글자 버튼 (Figma actionText, 예: 건너뛰기) */
export const AppBarTextAction = (props: AppBarTextActionProps) => {
  const { text, onPress } = props;

  return (
    <Pressable accessibilityRole="button" hitSlop={10} onPress={onPress}>
      <Text className="typo-KR_Body_14_SB text-text-03">{text}</Text>
    </Pressable>
  );
};
