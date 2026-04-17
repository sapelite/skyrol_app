import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/constants/useTheme';

function SkeletonBlock({ width, height, radius = 8, delay = 0 }: { width: number | string; height: number; radius?: number; delay?: number }) {
  const theme = useTheme();
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.85, { duration: 900, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [delay, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        { width: width as any, height, borderRadius: radius, backgroundColor: theme.separator },
        animatedStyle,
      ]}
    />
  );
}

export function BookingSkeleton() {
  const theme = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
      <View style={styles.row}>
        <SkeletonBlock width={120} height={12} />
        <SkeletonBlock width={64} height={18} radius={10} />
      </View>
      <View style={{ height: 12 }} />
      <SkeletonBlock width={140} height={16} />
      <View style={{ height: 6 }} />
      <SkeletonBlock width={180} height={12} />
      <View style={{ height: 12 }} />
      <View style={styles.row}>
        <SkeletonBlock width={70} height={20} />
        <SkeletonBlock width={16} height={16} radius={8} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
