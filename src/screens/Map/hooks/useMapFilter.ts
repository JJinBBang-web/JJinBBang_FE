/**
 * useMapFilter - 지도 필터 조건과 필터 바에 보일 글자
 *
 * @description 빈 배열과 전체 범위는 "조건 없음"입니다. 금액 단위는 만원이고, 범위의 최대값은 "제한 없음"을 뜻합니다.
 */
import { useState } from 'react';

export const BUILDING_TYPES = ['원룸', '투룸', '오피스텔', '아파트', '기숙사'] as const;
export const DEAL_TYPES = ['월세', '전세', '매매'] as const;
export const FLOOR_TYPES = ['저층', '중층', '고층'] as const;

export type BuildingType = (typeof BUILDING_TYPES)[number];
export type DealType = (typeof DEAL_TYPES)[number];
export type FloorType = (typeof FLOOR_TYPES)[number];
export type PriceRange = [number, number];

export type MapFilter = {
  buildings: BuildingType[];
  deals: DealType[];
  rent: PriceRange;
  deposit: PriceRange;
  floors: FloorType[];
};

export const RENT_MAX = 120;
export const RENT_STEP = 5;
export const DEPOSIT_MAX = 2000;
export const DEPOSIT_STEP = 100;

export const EMPTY_FILTER: MapFilter = {
  buildings: [],
  deals: [],
  rent: [0, RENT_MAX],
  deposit: [0, DEPOSIT_MAX],
  floors: [],
};

export const isRangeApplied = (range: PriceRange, max: number) => range[0] > 0 || range[1] < max;

/** 범위를 글자로 바꿉니다. 예) "300 이하" · "100~" · "100~300". 조건이 없으면 null */
export const formatRange = (range: PriceRange, max: number) => {
  const [low, high] = range;
  if (!isRangeApplied(range, max)) return null;
  if (low === 0) return `${high} 이하`;
  return high === max ? `${low}~` : `${low}~${high}`;
};

export type FilterItem = { key: keyof MapFilter; label: string; isApplied: boolean };

const toItem = (key: keyof MapFilter, name: string, value: string | null): FilterItem => ({
  key,
  label: value ? `${name} / ${value}` : name,
  isApplied: value !== null,
});

/** 필터 바에 놓을 버튼 목록 */
export const getFilterItems = (filter: MapFilter): FilterItem[] => [
  {
    key: 'buildings',
    label: filter.buildings.join(',') || '원룸,투룸+',
    isApplied: filter.buildings.length > 0,
  },
  {
    key: 'deals',
    label: filter.deals.join(',') || DEAL_TYPES.join(','),
    isApplied: filter.deals.length > 0,
  },
  toItem('deposit', '보증금', formatRange(filter.deposit, DEPOSIT_MAX)),
  toItem('rent', '월세', formatRange(filter.rent, RENT_MAX)),
  toItem('floors', '층수', filter.floors.join(',') || null),
];

export const useMapFilter = () => {
  const [filter, setFilter] = useState<MapFilter>(EMPTY_FILTER);
  const items = getFilterItems(filter);

  return {
    filter,
    items,
    hasFilter: items.some((item) => item.isApplied),
    applyFilter: setFilter,
    resetFilter: () => setFilter(EMPTY_FILTER),
  };
};
