/**
 * useKeyboardVisible - 화면 키보드가 올라와 있는지 알려주는 훅
 *
 * @example
 * const isKeyboardVisible = useKeyboardVisible();
 */
import { useEffect, useState } from 'react';

import { Keyboard } from 'react-native';

export const useKeyboardVisible = () => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', () => setIsKeyboardVisible(true));
    const hideListener = Keyboard.addListener('keyboardDidHide', () => setIsKeyboardVisible(false));

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  return isKeyboardVisible;
};
