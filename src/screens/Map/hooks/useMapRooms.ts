/**
 * useMapRooms - 지도에 보일 매물과 마커
 *
 * @description 지금은 임시 데이터입니다. 지도 API가 준비되면 이 파일만 바꿉니다.
 * 확대 단계에 따라 마커 단위가 달라집니다: 도 → 시 → 동 → 가까운 매물 묶음 → 매물 하나
 */
import { useMemo, useState } from 'react';

import type { LatLng, MapBounds, MapMarkerData } from '@/features/map/types/kakaoMap';

import {
  type BuildingType,
  type DealType,
  DEPOSIT_MAX,
  type FloorType,
  isRangeApplied,
  type MapFilter,
  type PriceRange,
  RENT_MAX,
} from './useMapFilter';

export type MapRoom = LatLng & {
  id: string;
  title: string;
  buildingName: string;
  building: BuildingType;
  deal: DealType;
  /** 보증금 · 전세금 · 매매가 (만원) */
  deposit: number;
  /** 월세 (만원). 월세 매물에만 있습니다. */
  rent: number;
  maintenance: number;
  floor: number;
  /** 평 */
  area: number;
  province: string;
  city: string;
  dong: string;
  tags: string[];
  isFavorite: boolean;
};

export type MarkerUnit = 'province' | 'city' | 'dong' | 'spot' | 'room';

/** 카카오맵 확대 단계(1이 가장 가까움)에 맞는 마커 단위 */
export const getMarkerUnit = (level: number): MarkerUnit => {
  if (level >= 10) return 'province';
  if (level >= 8) return 'city';
  if (level >= 6) return 'dong';
  if (level >= 4) return 'spot';
  return 'room';
};

/** 묶음 하나의 크기(도). 약 330m */
const SPOT_SIZE = 0.003;

/** 동별 임시 매물 수와 중심 좌표 (진주시) */
const TEMP_DONGS = [
  { dong: '가좌동', lat: 35.1563, lng: 128.1065, count: 16 },
  { dong: '호탄동', lat: 35.1622, lng: 128.1215, count: 6 },
  { dong: '칠암동', lat: 35.1812, lng: 128.0945, count: 10 },
  { dong: '상평동', lat: 35.1785, lng: 128.1165, count: 8 },
];
const TEMP_BUILDINGS: BuildingType[] = ['원룸', '원룸', '투룸', '오피스텔', '아파트'];
const TEMP_DEALS: DealType[] = ['월세', '월세', '전세', '월세', '매매'];
const TEMP_DEPOSIT: Record<DealType, number[]> = {
  월세: [300, 500, 200, 1000],
  전세: [5000, 10000, 7500],
  매매: [9000, 15000],
};

const TEMP_ROOMS: MapRoom[] = TEMP_DONGS.flatMap(({ dong, lat, lng, count }) =>
  Array.from({ length: count }, (_, index) => {
    const deal = TEMP_DEALS[(index + Math.floor(index / 5)) % TEMP_DEALS.length];
    const building = TEMP_BUILDINGS[index % TEMP_BUILDINGS.length];
    const deposits = TEMP_DEPOSIT[deal];
    // 해바라기씨 배열로 퍼뜨려 마커가 겹치지 않게 합니다.
    const angle = index * 2.4;
    const radius = 0.0011 * Math.sqrt(index);

    return {
      id: `${dong}-${index + 1}`,
      title: `${dong} 풀옵션 ${building}`,
      buildingName: `${dong.slice(0, -1)} ${index + 1}빌`,
      building,
      deal,
      deposit: deposits[index % deposits.length],
      rent: deal === '월세' ? 30 + ((index * 5) % 30) : 0,
      maintenance: 5,
      floor: (index % 9) + 1,
      area: 6 + (index % 5),
      lat: lat + radius * Math.cos(angle),
      lng: lng + radius * 1.2 * Math.sin(angle),
      province: '경상남도',
      city: '진주시',
      dong,
      tags: ['깨끗함', '역세권', '공원인접'],
      isFavorite: index % 6 === 0,
    };
  }),
);

/** 만원 단위 금액을 글자로 바꿉니다. 예) 7500 → "7500만", 10000 → "1억", 12000 → "1억 2000만" */
export const formatPrice = (price: number) => {
  const eok = Math.floor(price / 10000);
  const rest = price % 10000;
  if (eok === 0) return `${rest}만`;
  return rest === 0 ? `${eok}억` : `${eok}억 ${rest}만`;
};

const getFloorType = (floor: number): FloorType => {
  if (floor <= 3) return '저층';
  return floor <= 6 ? '중층' : '고층';
};

const isInRange = (value: number, range: PriceRange, max: number) =>
  value >= range[0] && (range[1] === max || value <= range[1]);

/** 월세 조건은 월세 매물만, 보증금 조건은 보증금이 있는 월세 · 전세 매물만 남깁니다. */
const matchesFilter = (room: MapRoom, filter: MapFilter) => {
  const { buildings, deals, floors, rent, deposit } = filter;
  if (buildings.length > 0 && !buildings.includes(room.building)) return false;
  if (deals.length > 0 && !deals.includes(room.deal)) return false;
  if (floors.length > 0 && !floors.includes(getFloorType(room.floor))) return false;
  if (isRangeApplied(rent, RENT_MAX) && !(room.deal === '월세' && isInRange(room.rent, rent, RENT_MAX)))
    return false;
  if (
    isRangeApplied(deposit, DEPOSIT_MAX) &&
    !(room.deal !== '매매' && isInRange(room.deposit, deposit, DEPOSIT_MAX))
  )
    return false;
  return true;
};

export const isInBounds = ({ lat, lng }: LatLng, bounds: MapBounds) =>
  lat >= bounds.south && lat <= bounds.north && lng >= bounds.west && lng <= bounds.east;

export const isBoundsInside = (inner: MapBounds, outer: MapBounds) =>
  inner.south >= outer.south &&
  inner.north <= outer.north &&
  inner.west >= outer.west &&
  inner.east <= outer.east;

/** 매물이 속한 마커의 id */
const getMarkerId = (room: MapRoom, unit: MarkerUnit) => {
  switch (unit) {
    case 'spot':
      return `spot:${Math.floor(room.lat / SPOT_SIZE)}:${Math.floor(room.lng / SPOT_SIZE)}`;
    case 'room':
      return `room:${room.id}`;
    default:
      return `${unit}:${room[unit]}`;
  }
};

export type RoomMarker = MapMarkerData & { rooms: MapRoom[] };

const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

/** 매물을 마커 단위로 묶습니다. */
export const createMarkers = (rooms: MapRoom[], unit: MarkerUnit): RoomMarker[] => {
  const groups = new Map<string, MapRoom[]>();
  rooms.forEach((room) => {
    const id = getMarkerId(room, unit);
    groups.set(id, [...(groups.get(id) ?? []), room]);
  });

  return [...groups].map(([id, group]) => {
    const [room] = group;
    const base = {
      id,
      rooms: group,
      lat: average(group.map((item) => item.lat)),
      lng: average(group.map((item) => item.lng)),
    };

    switch (unit) {
      case 'province':
        return { ...base, type: 'province', label: room.province };
      case 'city':
      case 'dong':
        return { ...base, type: 'region', count: group.length, label: room[unit] };
      case 'spot':
        return { ...base, type: 'spot', count: group.length };
      case 'room':
        return {
          ...base,
          type: 'price',
          area: `${room.area}평`,
          dealType: room.deal,
          price:
            room.deal === '월세' ? `${room.deposit}/${room.rent}` : formatPrice(room.deposit),
          buildingName: room.buildingName,
        };
    }
  });
};

type UseMapRoomsOptions = { filter: MapFilter; isFavoriteOnly: boolean };

export const useMapRooms = (options: UseMapRoomsOptions) => {
  const { filter, isFavoriteOnly } = options;
  const [allRooms, setAllRooms] = useState(TEMP_ROOMS);

  const rooms = useMemo(
    () =>
      allRooms.filter(
        (room) => matchesFilter(room, filter) && (!isFavoriteOnly || room.isFavorite),
      ),
    [allRooms, filter, isFavoriteOnly],
  );

  const toggleFavorite = (id: string) =>
    setAllRooms((prev) =>
      prev.map((room) => (room.id === id ? { ...room, isFavorite: !room.isFavorite } : room)),
    );

  return { rooms, toggleFavorite };
};
