import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Service } from '@/types';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';

const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  smartphone: 'phone-portrait-outline',
  'credit-card': 'card-outline',
  'file-check': 'document-text-outline',
  bike: 'bicycle-outline',
  car: 'car-outline',
  home: 'home-outline',
  shield: 'shield-checkmark-outline',
  headphones: 'headset-outline',
  'book-open': 'book-outline',
  map: 'map-outline',
  mountain: 'trail-sign-outline',
  waves: 'water-outline',
  wind: 'boat-outline',
  'palm-tree': 'leaf-outline',
  'cloud-sun': 'cloudy-outline',
  plane: 'airplane-outline',
  gauge: 'speedometer-outline',
  trophy: 'trophy-outline',
};

interface Props {
  service: Service;
  isSelected: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function ServiceDetailSheet({ service, isSelected, onToggle, onClose }: Props) {
  const theme = useTheme();
  const { t } = useTranslation();
  const iconName = ICON_MAP[service.icon] || 'help-circle-outline';

  const priceLabel = service.badge
    ? service.badge
    : service.basePrice !== null
      ? service.pricingModel === 'variable'
        ? `${t('from')} ${service.basePrice}€`
        : service.unit
          ? `${service.basePrice}€/${service.unit}`
          : `${service.basePrice}€`
      : null;

  const handleToggle = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(
        isSelected ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium
      );
    }
    onToggle();
  };

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(150)}
      style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

      <Animated.View
        entering={SlideInDown.duration(300).springify()}
        exiting={SlideOutDown.duration(200)}
        style={[styles.sheet, { backgroundColor: theme.card }]}>
        {/* Handle */}
        <View style={[styles.handle, { backgroundColor: theme.separator }]} />

        {/* Close */}
        <Pressable onPress={onClose} style={[styles.closeBtn, { backgroundColor: theme.iconBg }]}>
          <Ionicons name="close" size={18} color={theme.textSecondary} />
        </Pressable>

        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: theme.iconBg }]}>
            <Ionicons name={iconName} size={26} color={theme.textSecondary} />
          </View>
          <View style={styles.headerInfo}>
            <Text style={[styles.name, { color: theme.text }]}>{service.name}</Text>
            {priceLabel && <Text style={[styles.price, { color: theme.textSecondary }]}>{priceLabel}</Text>}
          </View>
        </View>

        {/* Note */}
        {service.note && (
          <View style={[styles.noteRow, { backgroundColor: theme.iconBg }]}>
            <Ionicons name="information-circle-outline" size={16} color={theme.textMuted} />
            <Text style={[styles.noteText, { color: theme.textSecondary }]}>{service.note}</Text>
          </View>
        )}

        {/* Features */}
        {service.features && service.features.length > 0 && (
          <View style={styles.features}>
            <Text style={[styles.featuresTitle, { color: theme.textSecondary }]}>{t('whatsIncluded')}</Text>
            {service.features.map((feature, i) => (
              <View key={i} style={styles.featureRow}>
                <View style={styles.featureDot}>
                  <Ionicons name="checkmark" size={12} color={Colors.coral[500]} />
                </View>
                <Text style={[styles.featureText, { color: theme.textSecondary }]}>{feature}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Action */}
        <Pressable
          onPress={handleToggle}
          style={({ pressed }) => [
            styles.actionBtn,
            isSelected ? [styles.actionBtnRemove, { backgroundColor: theme.iconBg }] : styles.actionBtnAdd,
            pressed && { opacity: 0.9 },
          ]}>
          <Ionicons
            name={isSelected ? 'close-circle-outline' : 'add-circle-outline'}
            size={20}
            color={isSelected ? theme.textSecondary : Colors.white}
          />
          <Text style={[styles.actionText, isSelected && [styles.actionTextRemove, { color: theme.textSecondary }]]}>
            {isSelected ? t('removeFromCart') : t('addToCart')}
          </Text>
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
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingTop: 12,
    paddingBottom: 36,
    maxHeight: '80%',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.dark[100],
    alignSelf: 'center',
    marginBottom: 16,
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 20,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.dark[50],
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.dark[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: { flex: 1 },
  name: {
    fontSize: 22,
    fontFamily: Fonts.heading.bold,
    color: Colors.dark[800],
  },
  price: {
    fontSize: 15,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[400],
    marginTop: 2,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.dark[50],
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  noteText: {
    fontSize: 13,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[400],
    flex: 1,
  },
  features: {
    marginBottom: 24,
  },
  featuresTitle: {
    fontSize: 14,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[500],
    marginBottom: 14,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  featureDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.coral[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  featureText: {
    fontSize: 15,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[600],
    flex: 1,
    lineHeight: 22,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
  },
  actionBtnAdd: {
    backgroundColor: Colors.coral[500],
  },
  actionBtnRemove: {
    backgroundColor: Colors.dark[50],
  },
  actionText: {
    fontSize: 16,
    fontFamily: Fonts.heading.bold,
    color: Colors.white,
  },
  actionTextRemove: {
    color: Colors.dark[500],
  },
});
