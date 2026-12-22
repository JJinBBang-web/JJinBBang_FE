/**
 * MyMenuList - MY 화면의 메뉴 목록 (화면정의서 MY-01 ⑥, MY-03)
 *
 * @description 메뉴 여섯 줄을 보여 주고, 누른 메뉴의 이름(MyMenuId)을 onPressMenu로 알려 줍니다.
 *
 * @example
 * <MyMenuList onPressMenu={handlePressMenu} />
 */
import { View } from 'react-native';

import type { IconName } from '@/shared/components/Icon';
import { MenuRow } from '@/shared/components/MenuRow';

export type MyMenuId = 'likedReviews' | 'recentReviews' | 'notice' | 'support' | 'notificationSettings' | 'account';

const MENUS: { id: MyMenuId; icon: IconName; label: string }[] = [
  { id: 'likedReviews', icon: 'heart', label: '좋아요 한 리뷰' },
  { id: 'recentReviews', icon: 'clock', label: '최근 본 리뷰' },
  { id: 'notice', icon: 'megaphone', label: '공지사항' },
  { id: 'support', icon: 'message', label: '고객센터' },
  { id: 'notificationSettings', icon: 'bell', label: '알림·마케팅 수신 설정' },
  { id: 'account', icon: 'person', label: '계정 관리' },
];

export type MyMenuListProps = {
  onPressMenu: (menuId: MyMenuId) => void;
};

export const MyMenuList = (props: MyMenuListProps) => {
  const { onPressMenu } = props;

  return (
    <View>
      {MENUS.map((menu) => (
        <MenuRow key={menu.id} icon={menu.icon} label={menu.label} onPress={() => onPressMenu(menu.id)} />
      ))}
    </View>
  );
};
