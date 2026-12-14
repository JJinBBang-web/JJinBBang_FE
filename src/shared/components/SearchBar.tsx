/**
 * SearchBar - 찐빵 ver.2 검색창 (Figma: 03 Component/search bar/Search bar)
 *
 * @description 지역·학교·건물을 찾는 검색창입니다. 화면 좌우 여백 16 기준 너비 343(부모 너비를 채웁니다).
 * props 이름과 값은 Figma variant 이름을 따릅니다. (Figma의 `style`은 RN `style`과 겹쳐서 `barStyle`로 받습니다.)
 * - barStyle: pill(탐색용 · 홈/지도, 완전 둥근 모서리, 돋보기 오른쪽) / box(폼 안 입력, 돋보기 왼쪽, `filled`만). 기본 pill
 * - size: large(높이 48, 글자 16) / medium(높이 40, 글자 14). 기본 large
 * - state: 기본 default
 *   - default: 검색창만 보입니다. 입력이 아니라 눌러서 검색 화면으로 이동하는 안내 문구형입니다. → `onPress`
 *   - focused: 눌러서 입력을 시작한 상태. 입력창 + 아래로 최근·추천 검색어 패널이 열립니다. → `onChangeText` `onSubmit`
 *   - filled: 입력값이 있는 상태. 입력값 + 지우기(X) + 패널. → `onClear`
 *   - result: 검색을 마친 결과·지도 화면. 입력값 + 지우기(X), 패널은 닫힙니다. 눌러서 다시 검색 화면으로 갑니다. → `onPress` `onClear`
 *   `focused`와 `filled`의 차이는 입력값이 있느냐뿐이라, 쓰는 쪽에서 `state={value ? 'filled' : 'focused'}`로 정해 넘깁니다.
 * - placeholder: 안내 문구. 입력값이 없을 때 보입니다. (Figma [텍스트])
 * - value: 입력값(검색어). focused · filled · result에서 보입니다.
 * - 패널 (focused · filled에서만 보임)
 *   - recentKeywords: 최근 검색어. 검색 기록이 없으면 넘기지 않거나 빈 배열로 두면 최근 검색어 영역이 빠집니다. (Figma [최근 검색어])
 *   - recommendedKeywords: 추천 검색어
 *   - onPressKeyword: 칩을 누르면 바로 검색 / onRemoveRecentKeyword: 최근 검색어의 X는 하나씩 삭제 / onClearRecentKeywords: 전체 삭제
 *   두 목록이 모두 비어 있으면 패널을 그리지 않고, 입력창은 전체가 둥근 모양이 됩니다.
 * - autoFocus: 입력창이 나타나자마자 커서를 넣습니다. default → focused로 같은 화면에서 바꿀 때나 검색 전용 화면에서 `autoFocus`를 켜야 한 번 더 누르지 않아도 바로 입력됩니다.
 * - className: 바깥 배치(너비, 여백)만 조절합니다. 색·높이는 바꾸지 않습니다.
 *
 * 홈에서 쓰는 모습(눌러서 이동)은 기본값 그대로입니다.
 *
 * @example
 * <SearchBar placeholder="학교, 동네, 지하철역으로 방 찾기" onPress={handlePressSearch} />
 * <SearchBar
 *   placeholder="학교, 동네, 지하철역으로 방 찾기"
 *   state={text ? 'filled' : 'focused'}
 *   value={text}
 *   onChangeText={setText}
 *   onSubmit={handleSubmit}
 *   onClear={handleClear}
 *   recentKeywords={recent}
 *   recommendedKeywords={recommended}
 *   onPressKeyword={handleSearch}
 *   onRemoveRecentKeyword={handleRemoveRecent}
 *   onClearRecentKeywords={handleClearRecent}
 * />
 */
import { Pressable, Text, TextInput, View } from 'react-native';

import { color, palette } from '@/constants/colors';
import { CHIP_ICON_SIZE, Chip } from '@/shared/components/Chip';
import { Icon } from '@/shared/components/Icon';

export type SearchBarStyle = 'pill' | 'box';
export type SearchBarSize = 'large' | 'medium';
export type SearchBarState = 'default' | 'focused' | 'filled' | 'result';

type SearchBarBaseProps = {
  /** 안내 문구. 입력값이 없을 때 보입니다. */
  placeholder: string;
  /** 입력값(검색어). focused · filled · result에서 보입니다. */
  value?: string;
  size?: SearchBarSize;
  /** default · result에서 검색창을 눌렀을 때 (검색 화면으로 이동) */
  onPress?: () => void;
  /** focused · filled에서 입력값이 바뀔 때 */
  onChangeText?: (text: string) => void;
  /** 키보드의 검색 버튼을 눌렀을 때 (보통 result로 바꿉니다) */
  onSubmit?: () => void;
  /** 지우기(X)를 눌렀을 때 (filled · result) */
  onClear?: () => void;
  /** 최근 검색어. 비어 있으면 최근 검색어 영역이 빠집니다. */
  recentKeywords?: string[];
  recommendedKeywords?: string[];
  /** 칩을 눌렀을 때 (바로 검색) */
  onPressKeyword?: (keyword: string) => void;
  /** 최근 검색어 칩의 X를 눌렀을 때 (하나씩 삭제) */
  onRemoveRecentKeyword?: (keyword: string) => void;
  /** 최근 검색어의 "전체 삭제"를 눌렀을 때 */
  onClearRecentKeywords?: () => void;
  /** 입력창이 처음 나타날 때 바로 커서를 넣습니다. default를 눌러 같은 화면에서 입력 상태로 바꿀 때나, 검색 전용 화면을 열 때 켭니다. */
  autoFocus?: boolean;
  /** 바깥 배치용 클래스 (너비, 여백). 색·높이는 바꾸지 않습니다. */
  className?: string;
  testID?: string;
};

type PillProps = { barStyle?: 'pill'; state?: SearchBarState };
/** box는 폼 안 입력이라 Figma에 filled만 있습니다. */
type BoxProps = { barStyle: 'box'; state: 'filled' };

export type SearchBarProps = SearchBarBaseProps & (PillProps | BoxProps);

/**
 * 사이즈별 레이아웃 (Tailwind 클래스, 값은 Figma에서 옴)
 * - 테두리(1)는 안쪽 여백에 더해집니다. (글자 시작 = 테두리 1 + 왼쪽 여백)
 */
const SIZE_STYLE = {
  large: {
    field: 'h-[48px]',
    pillPadding: 'pl-20 pr-16',
    boxPadding: 'px-[15px]',
    text: 'typo-KR_Body_16_R h-[24px]',
    boxSearchIconSize: 24,
  },
  medium: {
    field: 'h-[40px]',
    pillPadding: 'pl-16 pr-12',
    boxPadding: 'px-12',
    text: 'typo-KR_Body_14_R h-[21px]',
    boxSearchIconSize: 20,
  },
} as const;

/** pill 돋보기 · 지우기 아이콘 크기 */
const ICON_SIZE = 20;

/**
 * 상태별 입력창 모양
 * - default · result: 옅은 회색 면 + 테두리 한 바퀴, 완전 둥근 모양
 * - focused · filled: 흰 면 + 위쪽만 둥글게(아래 패널과 이어짐). focused는 아래쪽 테두리만, filled는 한 바퀴
 */
// TODO(color): 옅은 회색 면은 Figma 변수 surface/gray-subtlest. colors.ts에 토큰이 생기면 color.surface.graySubtlest로 교체
const GRAY_SUBTLEST = palette.gray[25];

const FIELD_APPEARANCE: Record<
  SearchBarState,
  { backgroundColor: string; borderClassName: string; isEditable: boolean }
> = {
  default: { backgroundColor: GRAY_SUBTLEST, borderClassName: 'border', isEditable: false },
  result: { backgroundColor: GRAY_SUBTLEST, borderClassName: 'border', isEditable: false },
  focused: { backgroundColor: color.surface.white, borderClassName: 'border-b', isEditable: true },
  filled: { backgroundColor: color.surface.white, borderClassName: 'border', isEditable: true },
};

/** 입력창 위쪽 · 패널 아래쪽 모서리 (pill 16 / box 10) */
const CORNER = {
  pill: { fieldOpen: 'rounded-t-[16px]', fieldAlone: 'rounded-[16px]', panel: 'rounded-b-[16px]' },
  box: { fieldOpen: 'rounded-t-[10px]', fieldAlone: 'rounded-[10px]', panel: 'rounded-b-[10px]' },
} as const;

/** 입력 중(focused · filled)에는 검색창과 패널이 떠 있는 모양입니다. Figma drop-shadow 0 2 4 20% (shadows 토큰에 없는 값) */
const FLOATING_SHADOW = { boxShadow: `0px 2px 4px 0px ${palette.neutral.black20}` } as const;

/** 최근 검색어 칩의 X 누름 영역 너비 = 칩 오른쪽 안쪽 여백 10 + 아이콘 + 아이콘 쪽 여백 10 (medium 칩 기준) */
const REMOVE_TARGET_WIDTH = CHIP_ICON_SIZE.medium + 20;

const TITLE_RECENT = '최근 검색어';
const TITLE_RECOMMENDED = '추천 검색어';
const LABEL_CLEAR_ALL = '전체 삭제';

type KeywordSectionProps = {
  title: string;
  keywords: string[];
  onPressKeyword?: (keyword: string) => void;
  /** 있으면 칩에 X가 붙고, 누르면 그 키워드만 삭제합니다. (최근 검색어) */
  onRemoveKeyword?: (keyword: string) => void;
  /** 있으면 제목 오른쪽에 "전체 삭제"가 붙습니다. (최근 검색어) */
  onClearAll?: () => void;
  isRemovable: boolean;
};

const KeywordSection = (props: KeywordSectionProps) => {
  const { title, keywords, onPressKeyword, onRemoveKeyword, onClearAll, isRemovable } = props;

  return (
    <View className="gap-12">
      <View className="flex-row items-center justify-between">
        <Text className="typo-KR_Body_14_SB" style={{ color: color.text['01'] }}>
          {title}
        </Text>
        {isRemovable ? (
          <Pressable accessibilityRole="button" hitSlop={8} onPress={onClearAll}>
            <Text className="typo-KR_Body_12_R" style={{ color: color.text['03'] }}>
              {LABEL_CLEAR_ALL}
            </Text>
          </Pressable>
        ) : null}
      </View>
      <View className="flex-row flex-wrap gap-8">
        {keywords.map((keyword) => (
          <View key={keyword} className="self-start">
            <Chip
              size="medium"
              text={keyword}
              onPress={() => onPressKeyword?.(keyword)}
              rightIcon={
                isRemovable
                  ? (contentColor) => (
                      <Icon name="close" size={CHIP_ICON_SIZE.medium} color={contentColor} />
                    )
                  : undefined
              }
            />
            {/*
              X는 칩 안에 넣지 않고 칩 위에 겹쳐 둡니다. 칩이 이미 버튼이라 안에 버튼을 또 넣으면
              (웹에서 button 안의 button) 잘못된 구조가 되기 때문입니다. 아이콘은 칩이 그리고, 눌림만 이 영역이 받습니다.
            */}
            {isRemovable ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${keyword} 삭제`}
                onPress={() => onRemoveKeyword?.(keyword)}
                className="absolute bottom-0 right-0 top-0 rounded-r-full"
                style={{ width: REMOVE_TARGET_WIDTH }}
              />
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
};

export const SearchBar = (props: SearchBarProps) => {
  const {
    barStyle = 'pill',
    size = 'large',
    state = 'default',
    placeholder,
    value = '',
    onPress,
    onChangeText,
    onSubmit,
    onClear,
    recentKeywords = [],
    recommendedKeywords = [],
    onPressKeyword,
    onRemoveRecentKeyword,
    onClearRecentKeywords,
    autoFocus: isAutoFocus,
    className,
    testID,
  } = props;

  const isBox = barStyle === 'box';
  const sizeStyle = SIZE_STYLE[size];
  const { backgroundColor, borderClassName, isEditable } = FIELD_APPEARANCE[state];
  const hasValue = value.length > 0;
  const hasClear = state === 'filled' || state === 'result';
  const hasRecent = recentKeywords.length > 0;
  const hasRecommended = recommendedKeywords.length > 0;
  const hasPanel = isEditable && (hasRecent || hasRecommended);

  const corner = CORNER[barStyle];
  const radiusClassName = isEditable
    ? hasPanel
      ? corner.fieldOpen
      : corner.fieldAlone
    : 'rounded-full';
  const paddingClassName = isBox ? sizeStyle.boxPadding : sizeStyle.pillPadding;
  const fieldClassName = `flex-row items-center gap-4 ${sizeStyle.field} ${paddingClassName} ${borderClassName} ${radiusClassName}`;
  const fieldStyle = {
    backgroundColor,
    borderColor: color.border.disabled,
    ...(isEditable ? FLOATING_SHADOW : null),
  };

  const searchIcon = (
    <Icon
      name="search"
      size={isBox ? sizeStyle.boxSearchIconSize : ICON_SIZE}
      color={color.icon.icGrayLight}
    />
  );

  const clearButton = hasClear ? (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="검색어 지우기"
      hitSlop={8}
      onPress={onClear}
    >
      <Icon name="circleClose-fill" size={ICON_SIZE} color={color.icon.icGrayLight} />
    </Pressable>
  ) : null;

  const textNode = isEditable ? (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      placeholder={placeholder}
      placeholderTextColor={color.text['04']}
      returnKeyType="search"
      autoFocus={isAutoFocus}
      accessibilityLabel={placeholder}
      className={`min-w-0 flex-1 p-0 outline-none ${sizeStyle.text}`}
      style={{ color: color.text['01'] }}
    />
  ) : (
    <Text
      numberOfLines={1}
      className={`flex-1 ${sizeStyle.text}`}
      style={{ color: hasValue ? color.text['01'] : color.text['04'] }}
    >
      {hasValue ? value : placeholder}
    </Text>
  );

  const fieldContent = (
    <>
      {isBox ? searchIcon : null}
      {textNode}
      {clearButton}
      {isBox ? null : searchIcon}
    </>
  );

  return (
    <View testID={testID} className={className}>
      {isEditable ? (
        <View className={fieldClassName} style={fieldStyle}>
          {fieldContent}
        </View>
      ) : (
        <Pressable
          accessibilityRole="search"
          accessibilityLabel={hasValue ? value : placeholder}
          onPress={onPress}
          className={fieldClassName}
          style={fieldStyle}
        >
          {fieldContent}
        </Pressable>
      )}
      {hasPanel ? (
        <View
          className={`gap-24 bg-surface-white px-16 py-20 ${corner.panel}`}
          style={FLOATING_SHADOW}
        >
          {hasRecent ? (
            <KeywordSection
              title={TITLE_RECENT}
              keywords={recentKeywords}
              onPressKeyword={onPressKeyword}
              onRemoveKeyword={onRemoveRecentKeyword}
              onClearAll={onClearRecentKeywords}
              isRemovable
            />
          ) : null}
          {hasRecommended ? (
            <KeywordSection
              title={TITLE_RECOMMENDED}
              keywords={recommendedKeywords}
              onPressKeyword={onPressKeyword}
              isRemovable={false}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
};
