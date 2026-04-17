import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Service } from '@/types';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { calculateServicePrice } from '@/lib/pricing';

const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  bike: 'bicycle-outline',
  car: 'car-outline',
  shield: 'shield-outline',
  headphones: 'headset-outline',
};

interface Props {
  service: Service;
  value: number;
  onChange: (value: number) => void;
}

export function DurationSlider({ service, value, onChange }: Props) {
  const min = service.minQuantity ?? 1;
  const max = service.maxQuantity ?? 30;
  const price = calculateServicePrice(service.id, value);
  const iconName = ICON_MAP[service.icon] || 'time-outline';
  const unitLabel = value === 1 ? (service.unit || 'unit') : `${service.unit || 'unit'}s`;
  const theme = useTheme();

  return (
    <Animated.View entering={FadeInDown.duration(300).springify()} style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
      <View style={styles.top}>
        <View style={styles.topLeft}>
          <Ionicons name={iconName} size={16} color={theme.textSecondary} />
          <Text style={[styles.name, { color: theme.textSecondary }]}>{service.name}</Text>
        </View>
        <Text style={[styles.price, { color: theme.text }]}>{price !== null ? `${price}€` : '-'}</Text>
      </View>

      <View style={styles.valueRow}>
        <Text style={[styles.valueBig, { color: theme.text }]}>{value}</Text>
        <Text style={[styles.valueUnit, { color: theme.textMuted }]}>{unitLabel}</Text>
      </View>

      <Slider
        style={styles.slider}
        minimumValue={min}
        maximumValue={max}
        step={1}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={theme.text}
        maximumTrackTintColor={theme.separator}
        thumbTintColor={theme.text}
      />

      <View style={styles.range}>
        <Text style={[styles.rangeText, { color: theme.textMuted }]}>{min}</Text>
        <View style={[styles.rangeLine, { backgroundColor: theme.separator }]} />
        <Text style={[styles.rangeText, { color: theme.textMuted }]}>{max}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 14,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[600],
  },
  price: {
    fontSize: 14,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[800],
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    paddingLeft: 24,
    marginBottom: 4,
  },
  valueBig: {
    fontSize: 28,
    fontFamily: Fonts.heading.bold,
    color: Colors.dark[800],
  },
  valueUnit: {
    fontSize: 14,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
  },
  slider: {
    width: '100%',
    height: 36,
  },
  range: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  rangeLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.dark[50],
    marginHorizontal: 8,
  },
  rangeText: {
    fontSize: 11,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
  },
});
