import { View, Pressable, StyleSheet, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/constants/useTheme';

const TAB_ICONS: Record<string, { outline: keyof typeof Ionicons.glyphMap; filled: keyof typeof Ionicons.glyphMap; size: number }> = {
  index: { outline: 'grid-outline', filled: 'grid', size: 21 },
  packs: { outline: 'diamond-outline', filled: 'diamond', size: 21 },
  guide: { outline: 'book-outline', filled: 'book', size: 21 },
  bookings: { outline: 'person-circle-outline', filled: 'person-circle', size: 23 },
};

export function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const bottomPadding = Math.max(insets.bottom, 12);

  const visibleRoutes = state.routes.filter((route) => {
    const options = descriptors[route.key].options;
    return (options as any).href !== null;
  });

  return (
    <View style={[styles.wrapper, { paddingBottom: bottomPadding }]}>
      <View style={styles.pill}>
        <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={[styles.darkOverlay, { backgroundColor: theme.tabBar }]} />
        <View style={styles.border} />
        <View style={styles.iconsRow}>
          {visibleRoutes.map((route) => {
            const realIndex = state.routes.indexOf(route);
            const isFocused = state.index === realIndex;
            const icon = TAB_ICONS[route.name];
            if (!icon) return null;

            const onPress = () => {
              if (Platform.OS !== 'web') {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                style={[styles.tab, isFocused && styles.tabActive]}>
                <Ionicons
                  name={isFocused ? icon.filled : icon.outline}
                  size={icon.size}
                  color={isFocused ? '#FFFFFF' : 'rgba(255,255,255,0.4)'}
                />
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    borderRadius: 40,
    overflow: 'hidden',
    marginHorizontal: 40,
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 20, 30, 0.82)',
  },
  border: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  iconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  tab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
});
