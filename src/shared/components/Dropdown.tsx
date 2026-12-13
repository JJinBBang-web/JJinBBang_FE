/**
 * Dropdown - 목록에서 하나를 고르는 선택 상자 (Figma: 03 Component/dropdown/dropdown box, option)
 *
 * @description 상자를 누르면 바로 아래에 목록이 펼쳐지고, 항목을 고르면 닫힙니다.
 * - size: large(56) / small(48)
 * - state: 보통은 넘기지 않습니다. 펼침(selected)과 선택 완료(filled)는 자동으로 처리되고,
 *          사용 제한이 있을 때만 disabled / readonly를 넘깁니다.
 * - 항목이 많으면 4번째 항목이 절반만 보이게 잘라, 더 있다는 것을 알려 줍니다. (Figma Dropdown guide)
 * - 정렬처럼 글자만 있는 작은 선택 버튼은 Select를 사용합니다.
 *
 * @example
 * <Dropdown label="은행" placeholder="은행을 선택해 주세요" value={bank} onChange={setBank}
 *   options={[{ value: 'kakao', label: '카카오뱅크' }, { value: 'nh', label: '농협' }]} />
 */
import { useState } from 'react';

import { Pressable, ScrollView, Text, View } from 'react-native';

import {
  FIELD_BOX_STYLE,
  FIELD_PLACEHOLDER_COLOR,
  FieldFrame,
  type FieldState,
  isFieldEditable,
} from './FieldFrame';
import { Icon } from './Icon';

export type DropdownSize = 'large' | 'small';

export type DropdownOption = {
  value: string;
  label: string;
};

export type DropdownProps = {
  options: DropdownOption[];
  /** 고른 항목의 value. 아직 고르지 않았으면 undefined */
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  size?: DropdownSize;
  state?: Extract<FieldState, 'default' | 'disabled' | 'readonly'>;
  testID?: string;
};

type DropdownListProps = Pick<DropdownProps, 'options' | 'value'> & {
  size: DropdownSize;
  onSelect: (value: string) => void;
};

const SIZE_STYLE = {
  large: { box: 'h-[56px] rounded-16', option: 'h-[56px]', optionHeight: 56 },
  small: { box: 'h-[48px] rounded-12', option: 'h-[48px]', optionHeight: 48 },
} as const;

/** 목록에 한 번에 보이는 항목 수 */
const VISIBLE_OPTION_COUNT = 3.5;

const DropdownList = (props: DropdownListProps) => {
  const { options, value, size, onSelect } = props;
  const { option: optionStyle, optionHeight } = SIZE_STYLE[size];

  return (
    <View className="overflow-hidden rounded-12 border border-divider-02 bg-surface-white">
      <ScrollView
        nestedScrollEnabled
        bounces={false}
        style={{ maxHeight: optionHeight * VISIBLE_OPTION_COUNT }}
      >
        {options.map((option) => (
          <Pressable
            key={option.value}
            accessibilityRole="menuitem"
            aria-selected={option.value === value}
            onPress={() => onSelect(option.value)}
            className={`justify-center px-16 hover:bg-surface-primarySubtle active:bg-surface-primarySubtle ${optionStyle}`}
          >
            <Text
              numberOfLines={1}
              className={`text-text-02 ${option.value === value ? 'typo-KR_Body_16_SB' : 'typo-KR_Body_16_R'}`}
            >
              {option.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export const Dropdown = (props: DropdownProps) => {
  const {
    options,
    value,
    onChange,
    placeholder,
    label,
    size = 'large',
    state = 'default',
    testID,
  } = props;

  const [isOpen, setIsOpen] = useState(false);

  const isDisabled = !isFieldEditable(state);
  const fieldState: FieldState = isOpen ? 'selected' : state;
  const selectedOption = options.find((option) => option.value === value);

  const handleSelect = (selectedValue: string) => {
    onChange(selectedValue);
    setIsOpen(false);
  };

  return (
    <FieldFrame state={fieldState} label={label}>
      <Pressable
        testID={testID}
        accessibilityRole="combobox"
        accessibilityLabel={label}
        accessibilityValue={{ text: selectedOption?.label ?? placeholder }}
        aria-expanded={isOpen}
        aria-disabled={isDisabled}
        disabled={isDisabled}
        onPress={() => setIsOpen(!isOpen)}
        className={`flex-row items-center gap-8 border px-16 ${SIZE_STYLE[size].box} ${FIELD_BOX_STYLE[fieldState]}`}
      >
        {selectedOption ? (
          <Text numberOfLines={1} className="typo-KR_Body_16_R flex-1 text-text-01">
            {selectedOption.label}
          </Text>
        ) : (
          <Text
            numberOfLines={1}
            className="typo-KR_Body_16_R flex-1"
            style={{ color: FIELD_PLACEHOLDER_COLOR[fieldState] }}
          >
            {placeholder}
          </Text>
        )}
        {size === 'large' ? (
          <Icon name="chevron-down-24" size={24} />
        ) : (
          <Icon name="chevron-down-20" size={20} />
        )}
      </Pressable>

      {isOpen ? (
        <DropdownList options={options} value={value} size={size} onSelect={handleSelect} />
      ) : null}
    </FieldFrame>
  );
};
