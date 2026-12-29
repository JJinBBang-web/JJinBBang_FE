/** FilterModal - 전체 필터 화면. [적용하기]를 눌러야 지도에 반영됩니다. */
import { type ReactNode, useState } from 'react';

import { Modal, ScrollView, Text, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BUILDING_TYPES,
  DEAL_TYPES,
  DEPOSIT_MAX,
  DEPOSIT_STEP,
  FLOOR_TYPES,
  formatRange,
  type MapFilter,
  type PriceRange,
  RENT_MAX,
  RENT_STEP,
} from '@/screens/Map/hooks/useMapFilter';
import { AppBar, AppBarIconAction } from '@/shared/components/AppBar';
import { BottomCTA } from '@/shared/components/BottomCTA';
import { Chip } from '@/shared/components/Chip';
import { Slider } from '@/shared/components/Slider';


const Section = (props: { title: string; value?: string; children: ReactNode }) => (
  <View className="gap-12">
    <View className="flex-row items-center justify-between">
      <Text className="typo-KR_Body_18_SB text-text-02">{props.title}</Text>
      {props.value ? (
        <Text className="typo-KR_Body_14_SB text-text-primary">{props.value}</Text>
      ) : null}
    </View>
    {props.children}
  </View>
);

type ChipSectionProps<T extends string> = {
  title: string;
  options: readonly T[];
  value: T[];
  onChange: (value: T[]) => void;
};

const ChipSection = <T extends string>(props: ChipSectionProps<T>) => {
  const { title, options, value, onChange } = props;

  return (
    <Section title={title}>
      <View className="flex-row flex-wrap gap-8">
        {options.map((option) => {
          const isSelected = value.includes(option);
          return (
            <Chip
              key={option}
              size="large"
              text={option}
              accessibilityRole="checkbox"
              state={isSelected ? 'selected' : 'default'}
              onPress={() =>
                // 고른 순서와 상관없이 보기 순서대로 둡니다.
                onChange(
                  options.filter((item) =>
                    item === option ? !isSelected : value.includes(item),
                  ),
                )
              }
            />
          );
        })}
      </View>
    </Section>
  );
};

type PriceSectionProps = {
  title: string;
  max: number;
  step: number;
  middleLabel: string;
  value: PriceRange;
  onChange: (value: PriceRange) => void;
};

const PriceSection = (props: PriceSectionProps) => {
  const { title, max, step, middleLabel, value, onChange } = props;
  const text = formatRange(value, max);

  return (
    <Section title={title} value={text ? `${text} (만원)` : '무제한'}>
      <Slider
        min={0}
        max={max}
        step={step}
        value={value}
        onValueChange={onChange}
        tickLabels={['최소', middleLabel, '최대']}
        accessibilityLabel={title}
      />
    </Section>
  );
};

export type FilterModalProps = {
  filter: MapFilter;
  onApply: (filter: MapFilter) => void;
  onClose: () => void;
};

export const FilterModal = (props: FilterModalProps) => {
  const { filter, onApply, onClose } = props;
  const { top } = useSafeAreaInsets();
  const [draft, setDraft] = useState(filter);

  const update = (patch: Partial<MapFilter>) => setDraft((prev) => ({ ...prev, ...patch }));

  return (
    <Modal animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-background-white" style={{ paddingTop: top }}>
        <AppBar
          depth="2+"
          titleAlign="center"
          title="전체 필터"
          leading={<AppBarIconAction icon="close" accessibilityLabel="닫기" onPress={onClose} />}
        />
        <ScrollView className="flex-1" contentContainerClassName="gap-20 px-24 py-16">
          <ChipSection
            title="건물 유형"
            options={BUILDING_TYPES}
            value={draft.buildings}
            onChange={(buildings) => update({ buildings })}
          />
          <ChipSection
            title="거래 유형"
            options={DEAL_TYPES}
            value={draft.deals}
            onChange={(deals) => update({ deals })}
          />
          <PriceSection
            title="월세"
            max={RENT_MAX}
            step={RENT_STEP}
            middleLabel="60만원"
            value={draft.rent}
            onChange={(rent) => update({ rent })}
          />
          <PriceSection
            title="보증금"
            max={DEPOSIT_MAX}
            step={DEPOSIT_STEP}
            middleLabel="1000만원"
            value={draft.deposit}
            onChange={(deposit) => update({ deposit })}
          />
          <ChipSection
            title="층수"
            options={FLOOR_TYPES}
            value={draft.floors}
            onChange={(floors) => update({ floors })}
          />
        </ScrollView>
        <BottomCTA primary={{ text: '적용하기', onPress: () => onApply(draft) }} />
      </View>
    </Modal>
  );
};
