import { useMemo, useRef, useState } from 'react';

import { View } from 'react-native';

import { useRouter } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { KakaoMapView } from '@/features/map/components/KakaoMapView';
import { MapFab } from '@/features/map/components/MapFab';
import { ViewSwitchFab } from '@/features/map/components/ViewSwitchFab';
import type {
  KakaoMapHandle,
  LatLng,
  MapBounds,
  MapCamera,
  MapPlace,
  MapView,
} from '@/features/map/types/kakaoMap';
import { BottomCTA } from '@/shared/components/BottomCTA';
import { Toast } from '@/shared/components/Toast';

import { FilterModal } from './components/FilterModal';
import { MapHeader } from './components/MapHeader';
import { RoomSheet, SHEET_HEIGHT } from './components/RoomSheet';
import { SearchOverlay } from './components/SearchOverlay';
import { useMapFilter } from './hooks/useMapFilter';
import {
  createMarkers,
  getMarkerUnit,
  isBoundsInside,
  isInBounds,
  type MapRoom,
  useMapRooms,
} from './hooks/useMapRooms';
import { useMyLocation } from './hooks/useMyLocation';

/** 첫 화면은 피그마 '지도_기본'처럼 도 단위로 봅니다. */
const INITIAL_CAMERA: MapCamera = { center: { lat: 35.1799, lng: 128.1076 }, level: 10 };
/** 도 · 시 마커를 누르면 한 단계 아래 단위가 보이는 만큼 확대합니다. */
const ZOOM_LEVEL = { province: 8, city: 6 };
const SEARCH_LEVEL = 5;
const MY_LOCATION_LEVEL = 4;

const CTA_HEIGHT = 80;
const FAB_GAP = 16;
const EXPANDED_RATIO = 0.8;
const TOAST_DURATION = 2500;

/** marker: 마커를 눌러 연 시트 / area: 화면에 보이는 매물 전체 */
type Selection = { type: 'marker'; id: string } | { type: 'area'; bounds: MapBounds };

export const MapScreen = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const mapRef = useRef<KakaoMapHandle>(null);

  const [view, setView] = useState<MapView | null>(null);
  /** 마커를 불러온 지역. 이 밖으로 나가면 [이 지역 매물보기]가 켜집니다. */
  const [searchedBounds, setSearchedBounds] = useState<MapBounds | null>(null);
  /** 검색 · 현재 위치 · 확대처럼 앱이 옮긴 이동은 버튼을 누르지 않아도 다시 불러옵니다. */
  const shouldSearchNextView = useRef(true);

  const [selection, setSelection] = useState<Selection | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isFavoriteOnly, setIsFavoriteOnly] = useState(false);
  const [mapHeight, setMapHeight] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const { filter, items, hasFilter, applyFilter, resetFilter } = useMapFilter();
  const { rooms, toggleFavorite } = useMapRooms({ filter, isFavoriteOnly });
  const { isLocating, getMyLocation } = useMyLocation();

  const unit = getMarkerUnit(view?.level ?? INITIAL_CAMERA.level);
  const groups = useMemo(
    () =>
      searchedBounds
        ? createMarkers(
            rooms.filter((room) => isInBounds(room, searchedBounds)),
            unit,
          )
        : [],
    [rooms, searchedBounds, unit],
  );
  const selectedMarkerId = selection?.type === 'marker' ? selection.id : null;
  const markers = useMemo(
    () =>
      groups.map(({ rooms: _rooms, ...marker }) => ({
        ...marker,
        isSelected: marker.id === selectedMarkerId,
      })),
    [groups, selectedMarkerId],
  );

  const getSelectedRooms = (): MapRoom[] => {
    if (!selection) return [];
    if (selection.type === 'area') return rooms.filter((room) => isInBounds(room, selection.bounds));
    return groups.find((group) => group.id === selection.id)?.rooms ?? [];
  };
  const selectedRooms = getSelectedRooms();
  const isSheetOpen = selectedRooms.length > 0;

  const visibleCount = view ? rooms.filter((room) => isInBounds(room, view.bounds)).length : 0;
  const isMoved =
    view !== null && searchedBounds !== null && !isBoundsInside(view.bounds, searchedBounds);

  const showToast = (message: string) => {
    clearTimeout(toastTimer.current);
    setToastMessage(message);
    toastTimer.current = setTimeout(() => setToastMessage(null), TOAST_DURATION);
  };

  const closeSheet = () => {
    setSelection(null);
    setIsExpanded(false);
  };

  const moveTo = (center: LatLng, level: number) => {
    shouldSearchNextView.current = true;
    closeSheet();
    mapRef.current?.moveTo(center, level);
  };

  const handleViewChange = (next: MapView) => {
    // 마커 단위가 바뀌면 고른 마커가 사라지므로 시트도 닫습니다.
    if (view && getMarkerUnit(view.level) !== getMarkerUnit(next.level)) closeSheet();
    setView(next);
    if (shouldSearchNextView.current) {
      shouldSearchNextView.current = false;
      setSearchedBounds(next.bounds);
    }
  };

  const handlePressMarker = (id: string) => {
    const marker = groups.find((group) => group.id === id);
    if (!marker) return;
    if (unit === 'province' || unit === 'city') {
      moveTo(marker, ZOOM_LEVEL[unit]);
      return;
    }
    setIsExpanded(false);
    setSelection({ type: 'marker', id });
  };

  const showArea = () => {
    if (!view) return;
    setSearchedBounds(view.bounds);
    if (visibleCount === 0) {
      showToast('이 지역에는 아직 매물이 없어요');
      return;
    }
    setIsExpanded(false);
    setSelection({ type: 'area', bounds: view.bounds });
  };

  const handleSearch = (nextKeyword: string) => {
    setIsSearchOpen(false);
    setKeyword(nextKeyword);
    mapRef.current?.search(nextKeyword);
  };

  const handleSearchResult = (place: MapPlace | null) => {
    if (place) moveTo(place, SEARCH_LEVEL);
    else showToast('찾는 곳이 없어요. 다른 이름으로 검색해 보세요');
  };

  const handlePressMyLocation = async () => {
    if (isLocating) return;
    const result = await getMyLocation();
    if ('errorMessage' in result) {
      showToast(result.errorMessage);
      return;
    }
    mapRef.current?.setMyLocation(result.position);
    moveTo(result.position, MY_LOCATION_LEVEL);
  };

  const handleResetFilter = () => {
    closeSheet();
    resetFilter();
  };

  const handlePressBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const bottomHeight = isSheetOpen ? SHEET_HEIGHT : CTA_HEIGHT;

  return (
    <View className="flex-1 bg-background-white" style={{ paddingTop: top }}>
      <View className="flex-1">
        <MapHeader
          keyword={keyword}
          filterItems={items}
          hasFilter={hasFilter}
          onPressBack={handlePressBack}
          onPressSearch={() => setIsSearchOpen(true)}
          onClearKeyword={() => setKeyword('')}
          onPressFilter={() => setIsFilterOpen(true)}
          onResetFilter={handleResetFilter}
        />
        <View
          className="flex-1 overflow-hidden"
          onLayout={(event) => setMapHeight(event.nativeEvent.layout.height)}
        >
          <KakaoMapView
            ref={mapRef}
            initialCamera={INITIAL_CAMERA}
            markers={markers}
            onViewChange={handleViewChange}
            onPressMarker={handlePressMarker}
            onPressMap={closeSheet}
            onSearchResult={handleSearchResult}
          />
          <View className="absolute right-16 top-20 gap-8">
            <MapFab
              icon="favorite"
              state={isFavoriteOnly ? 'active' : 'default'}
              onPress={() => setIsFavoriteOnly((prev) => !prev)}
            />
            <MapFab
              icon="nearby"
              state={selection?.type === 'area' && isSheetOpen ? 'active' : 'default'}
              onPress={showArea}
            />
          </View>
          <View className="absolute right-16" style={{ bottom: bottomHeight + FAB_GAP }}>
            <MapFab
              icon="myLocation"
              state={isLocating ? 'active' : 'default'}
              onPress={handlePressMyLocation}
            />
          </View>
          {isSheetOpen ? (
            <>
              <View
                className="absolute left-1/2 -ml-[66px]"
                style={{ bottom: bottomHeight + FAB_GAP }}
              >
                <ViewSwitchFab view="review" onPress={() => router.navigate('/review')} />
              </View>
              <RoomSheet
                rooms={selectedRooms}
                isExpanded={isExpanded}
                expandedHeight={mapHeight * EXPANDED_RATIO}
                onChangeExpanded={setIsExpanded}
                onClose={closeSheet}
                onToggleFavorite={toggleFavorite}
              />
            </>
          ) : (
            <View className="absolute inset-x-0 bottom-0">
              <BottomCTA
                layout="horizontal"
                safeArea={false}
                secondary={{
                  type: 'outline',
                  text: '찜 목록',
                  onPress: () => router.navigate('/heartList'),
                }}
                primary={{
                  text: `이 지역 매물보기(${visibleCount}건)`,
                  state: isMoved ? 'default' : 'disabled',
                  onPress: showArea,
                }}
              />
            </View>
          )}
          {toastMessage ? (
            <View
              className="absolute inset-x-16"
              style={{ bottom: bottomHeight + FAB_GAP, pointerEvents: 'none' }}
            >
              <Toast type="information" message={toastMessage} />
            </View>
          ) : null}
        </View>
        {isSearchOpen ? (
          <SearchOverlay
            initialKeyword={keyword}
            onSearch={handleSearch}
            onClose={() => setIsSearchOpen(false)}
          />
        ) : null}
      </View>
      {isFilterOpen ? (
        <FilterModal
          filter={filter}
          onApply={(next) => {
            closeSheet();
            applyFilter(next);
            setIsFilterOpen(false);
          }}
          onClose={() => setIsFilterOpen(false)}
        />
      ) : null}
    </View>
  );
};
