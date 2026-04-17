import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';

interface Props {
  onViewPacks: () => void;
  onDismiss: () => void;
}

export function PackSuggestionPopup({ onViewPacks, onDismiss }: Props) {
  const theme = useTheme();
  const { t } = useTranslation();
  const handleViewPacks = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onViewPacks();
  };

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(150)}
      style={styles.overlay}>
      <Animated.View
        entering={SlideInDown.duration(300).springify()}
        exiting={SlideOutDown.duration(200)}
        style={[styles.card, { backgroundColor: theme.card }]}>
        <Pressable onPress={onDismiss} style={[styles.closeBtn, { backgroundColor: theme.iconBg }]}>
          <Ionicons name="close" size={18} color={theme.textSecondary} />
        </Pressable>

        <View style={styles.iconRow}>
          <View style={styles.iconCircle}>
            <Ionicons name="sparkles" size={22} color={Colors.coral[500]} />
          </View>
        </View>

        <Text style={[styles.title, { color: theme.text }]}>{t('saveWithPack')}</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          {t('saveWithPackSub')}
        </Text>

        <Pressable
          onPress={handleViewPacks}
          style={({ pressed }) => [
            styles.btn,
            pressed && { opacity: 0.9 },
          ]}>
          <Text style={styles.btnText}>{t('viewPacks')}</Text>
          <Ionicons name="arrow-forward" size={16} color={Colors.white} />
        </Pressable>

        <Pressable onPress={onDismiss} style={styles.skipBtn}>
          <Text style={[styles.skipText, { color: theme.textMuted }]}>{t('maybeLater')}</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 32,
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.dark[50],
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  iconRow: {
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.coral[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.heading.bold,
    color: Colors.dark[800],
    textAlign: 'center',
    marginBottom: 8,
  },
  body: {
    fontSize: 15,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[400],
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.coral[500],
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  btnText: {
    fontSize: 16,
    fontFamily: Fonts.heading.bold,
    color: Colors.white,
  },
  skipBtn: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 14,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
  },
});
