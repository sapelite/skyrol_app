import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { SkyrolLogo } from './SkyrolLogo';
import { SkyrolBrand } from './SkyrolBrand';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';

interface Props {
  onFinish: () => void;
}

export function SplashLoader({ onFinish }: Props) {
  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const logoRotate = useSharedValue(-180);

  const textOpacity = useSharedValue(0);
  const textY = useSharedValue(16);

  const subtitleOpacity = useSharedValue(0);
  const lineWidth = useSharedValue(0);
  const containerOpacity = useSharedValue(1);

  useEffect(() => {
    // Logo appears with rotation
    logoOpacity.value = withTiming(1, { duration: 400 });
    logoScale.value = withSpring(1, { damping: 14, stiffness: 120 });
    logoRotate.value = withTiming(0, { duration: 700, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });

    // Brand text slides up
    textOpacity.value = withDelay(400, withTiming(1, { duration: 400 }));
    textY.value = withDelay(400, withSpring(0, { damping: 16 }));

    // Subtitle fades in
    subtitleOpacity.value = withDelay(700, withTiming(1, { duration: 400 }));

    // Accent line expands
    lineWidth.value = withDelay(800, withTiming(48, { duration: 500, easing: Easing.out(Easing.ease) }));

    // Fade out
    containerOpacity.value = withDelay(2200, withTiming(0, { duration: 350 }, (finished) => {
      if (finished) runOnJS(onFinish)();
    }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotate.value}deg` },
    ],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textY.value }],
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const lineStyle = useAnimatedStyle(() => ({
    width: lineWidth.value,
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <View style={styles.center}>
        {/* Logo */}
        <Animated.View style={[styles.logoWrap, logoStyle]}>
          <SkyrolLogo size={56} />
        </Animated.View>

        {/* Brand name — uses the same SkyrolBrand component as all tabs */}
        <Animated.View style={[styles.brandWrap, textStyle]}>
          <SkyrolBrand size="xl" />
        </Animated.View>

        {/* Accent line */}
        <Animated.View style={[styles.accentLine, lineStyle]} />

        {/* Tagline */}
        <Animated.View style={subtitleStyle}>
          <Text style={styles.subtitle}>Your Bali Trip in 1 Click</Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  center: {
    alignItems: 'center',
  },
  logoWrap: {
    marginBottom: 24,
  },
  brandWrap: {
    marginBottom: 14,
  },
  accentLine: {
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.coral[500],
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[300],
    letterSpacing: 0.5,
  },
});
