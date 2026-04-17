import { useEffect, useState } from 'react';
import { Text, StyleSheet, Platform } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Network from 'expo-network';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTranslation } from '@/constants/i18n';

export function OfflineBanner() {
  const [online, setOnline] = useState(true);
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let active = true;

    const check = async () => {
      try {
        const state = await Network.getNetworkStateAsync();
        if (!active) return;
        setOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
      } catch {
        /* ignore */
      }
    };

    check();
    const interval = setInterval(check, 4000);
    const sub = Network.addNetworkStateListener?.((state) => {
      if (!active) return;
      setOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
    });

    return () => {
      active = false;
      clearInterval(interval);
      sub?.remove?.();
    };
  }, []);

  if (online) return null;

  return (
    <Animated.View
      entering={FadeInDown.duration(200)}
      exiting={FadeOutDown.duration(150)}
      style={[styles.banner, { paddingTop: insets.top + 8 }]}>
      <Ionicons name="cloud-offline-outline" size={14} color={Colors.white} />
      <Text style={styles.text}>{t('offlineMessage')}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.dark[800],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingBottom: 8,
    zIndex: 1000,
  },
  text: { color: Colors.white, fontSize: 12, fontFamily: Fonts.body.semiBold, letterSpacing: 0.3 },
});
