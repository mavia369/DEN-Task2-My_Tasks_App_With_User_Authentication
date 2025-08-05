import { useFocusEffect } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import { useCallback } from 'react';

const useDisableBackButton = () => {
  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => true
      );

      // ✅ Proper cleanup for newer versions
      return () => backHandler.remove();
    }, [])
  );
};

export default useDisableBackButton;
