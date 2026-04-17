import { useState, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  FlatList,
  Platform,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SkyrolLogo } from './SkyrolLogo';
import { SkyrolBrand } from './SkyrolBrand';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const ONBOARDING_KEY = 'skyrol_onboarding_done';

interface Slide {
  id: string;
  image: any;
  title: string;
  subtitle: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

const SLIDES: Slide[] = [
  {
    id: 'welcome',
    image: require('@/assets/images/beach2.jpg'),
    title: 'Welcome to Skyrol',
    subtitle: 'Your Bali trip, organized in minutes. We handle the logistics so you enjoy the adventure.',
  },
  {
    id: 'how',
    image: require('@/assets/images/ricefield1.jpg'),
    title: 'Pick. Customize. Go.',
    subtitle: 'Select the services you need, adjust durations, and we\'ll prepare everything before you land.',
    icon: 'sparkles',
  },
  {
    id: 'start',
    image: require('@/assets/images/temple1.jpg'),
    title: 'Ready for Bali?',
    subtitle: 'Browse services, choose a pack, or build your own custom trip. Let\'s plan your adventure.',
    icon: 'airplane',
  },
];

interface Props {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const insets = useSafeAreaInsets();
  const isLast = currentIndex === SLIDES.length - 1;

  const handleNext = async () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (isLast) {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      onComplete();
    } else {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    onComplete();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_W);
          setCurrentIndex(idx);
        }}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.slide}>
            {/* Photo */}
            <View style={styles.imageWrap}>
              <Image
                source={item.image}
                style={styles.image}
                contentFit="cover"
                transition={300}
              />
            </View>

            {/* Content */}
            <View style={styles.content}>
              {index === 0 ? (
                <View style={styles.brandRow}>
                  <SkyrolBrand size="lg" />
                </View>
              ) : item.icon ? (
                <View style={styles.iconCircle}>
                  <Ionicons name={item.icon} size={24} color={Colors.coral[500]} />
                </View>
              ) : null}

              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          </View>
        )}
      />

      {/* Bottom controls */}
      <View style={styles.bottom}>
        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === currentIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          {!isLast && (
            <Pressable onPress={handleSkip} style={styles.skipBtn}>
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          )}

          <Pressable
            onPress={handleNext}
            style={({ pressed }) => [
              styles.nextBtn,
              isLast && styles.nextBtnFull,
              pressed && { opacity: 0.9 },
            ]}>
            <Text style={styles.nextText}>
              {isLast ? 'Get started' : 'Next'}
            </Text>
            <Ionicons
              name={isLast ? 'arrow-forward' : 'chevron-forward'}
              size={18}
              color={Colors.white}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export async function hasCompletedOnboarding(): Promise<boolean> {
  const value = await AsyncStorage.getItem(ONBOARDING_KEY);
  return value === 'true';
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    zIndex: 99,
  },
  slide: {
    width: SCREEN_W,
  },
  imageWrap: {
    height: SCREEN_H * 0.38,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 28,
    justifyContent: 'flex-start',
  },
  brandRow: {
    marginBottom: 16,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.coral[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontFamily: Fonts.heading.bold,
    color: Colors.dark[800],
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[400],
    lineHeight: 23,
  },
  // Bottom
  bottom: {
    paddingHorizontal: 32,
    paddingBottom: 20,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  dot: {
    height: 4,
    borderRadius: 2,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.coral[500],
  },
  dotInactive: {
    width: 8,
    backgroundColor: Colors.dark[100],
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  skipBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  skipText: {
    fontSize: 16,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[300],
  },
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.dark[800],
    paddingVertical: 16,
    borderRadius: 14,
  },
  nextBtnFull: {
    flex: 2,
    backgroundColor: Colors.coral[500],
  },
  nextText: {
    fontSize: 16,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.white,
  },
});
