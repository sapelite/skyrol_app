import { Pressable, Text, View, StyleSheet, Platform } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Service } from '@/types';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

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
  plane: 'airplane-outline',
  'plane-arrival': 'airplane-outline',
};

const FILLED_ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  smartphone: 'phone-portrait',
  'credit-card': 'card',
  'file-check': 'document-text',
  bike: 'bicycle',
  car: 'car',
  home: 'home',
  shield: 'shield-checkmark',
  headphones: 'headset',
  'book-open': 'book',
  map: 'map',
  plane: 'airplane',
  'plane-arrival': 'airplane',
};

const TAG_CONFIG: Record<string, { label: string; color: string }> = {
  hot: { label: 'HOT', color: Colors.coral[500] },
  popular: { label: 'POPULAR', color: '#3B82F6' },
  'must-have': { label: 'MUST', color: '#F59E0B' },
  'best-value': { label: 'VALUE', color: '#10B981' },
  new: { label: 'NEW', color: '#8B5CF6' },
};

interface Props {
  service: Service;
  isSelected: boolean;
  isLocked?: boolean;
  lockedHint?: string;
  onPress: () => void;
  onLongPress?: () => void;
}

export function ServiceCard({ service, isSelected, isLocked, lockedHint, onPress, onLongPress }: Props) {
  const scale = useSharedValue(1);
  const theme = useTheme();
  const iconName = isLocked
    ? 'lock-closed-outline'
    : isSelected
      ? (FILLED_ICON_MAP[service.icon] || 'help-circle')
      : (ICON_MAP[service.icon] || 'help-circle-outline');
  const tag = !isLocked && service.tag ? TAG_CONFIG[service.tag] : null;

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };
  const handlePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(
        isSelected ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium
      );
    }
    onPress();
  };

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const priceLabel = service.badge
    ? service.badge
    : service.basePrice !== null
      ? service.pricingModel === 'variable'
        ? `from ${service.basePrice}€`
        : service.unit
          ? `${service.basePrice}€/${service.unit}`
          : `${service.basePrice}€`
      : null;

  return (
    <AnimatedPressable
      onPress={handlePress}
      onLongPress={onLongPress}
      delayLongPress={400}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[{ flex: 1 }, animStyle]}>
      <View style={[
        styles.card,
        { backgroundColor: theme.card, shadowColor: theme.shadow },
        isSelected && styles.cardSelected,
        isLocked && styles.cardLocked,
      ]}>
        {/* Tag */}
        {tag && (
          <View style={[styles.tag, { backgroundColor: tag.color }]}>
            <Text style={styles.tagText}>{tag.label}</Text>
          </View>
        )}

        {/* Selected check */}
        {isSelected && (
          <View style={styles.check}>
            <Ionicons name="checkmark" size={12} color={Colors.white} />
          </View>
        )}

        {/* Locked badge */}
        {isLocked && (
          <View style={styles.lockBadge}>
            <Ionicons name="lock-closed" size={10} color={Colors.white} />
          </View>
        )}

        {/* Icon */}
        <View style={[
          styles.iconWrap,
          { backgroundColor: theme.iconBg },
          isSelected && styles.iconWrapSelected,
          isLocked && styles.iconWrapLocked,
        ]}>
          <Ionicons
            name={iconName}
            size={22}
            color={isLocked ? theme.textMuted : isSelected ? Colors.coral[500] : theme.textSecondary}
          />
        </View>

        {/* Name */}
        <Text
          style={[
            styles.name,
            { color: theme.text },
            isSelected && styles.nameSelected,
            isLocked && { color: theme.textMuted },
          ]}
          numberOfLines={2}>
          {service.name}
        </Text>

        {/* Price / locked hint */}
        {isLocked && lockedHint ? (
          <Text style={[styles.price, { color: theme.textMuted }]} numberOfLines={2}>
            {lockedHint}
          </Text>
        ) : priceLabel ? (
          <Text style={[styles.price, { color: theme.textMuted }, isSelected && styles.priceSelected]} numberOfLines={1}>
            {priceLabel}
          </Text>
        ) : null}
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingTop: 18,
    paddingBottom: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    minHeight: 130,
    justifyContent: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardSelected: {
    backgroundColor: Colors.coral[50],
    shadowColor: Colors.coral[500],
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  cardLocked: {
    opacity: 0.55,
  },
  iconWrapLocked: {
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  lockBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.dark[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    position: 'absolute',
    top: 8,
    right: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 8,
    fontFamily: Fonts.heading.bold,
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  check: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.coral[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.sand[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconWrapSelected: {
    backgroundColor: 'rgba(255,59,92,0.12)',
  },
  name: {
    fontSize: 13,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[700],
    textAlign: 'center',
    lineHeight: 17,
    alignSelf: 'stretch',
  },
  nameSelected: {
    color: Colors.dark[800],
  },
  price: {
    fontSize: 12,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
    marginTop: 2,
    alignSelf: 'stretch',
    textAlign: 'center',
  },
  priceSelected: {
    color: Colors.coral[500],
    fontFamily: Fonts.body.medium,
  },
});
