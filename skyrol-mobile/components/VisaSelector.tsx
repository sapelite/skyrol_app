import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { VISA_OPTIONS } from '@/lib/constants';

interface Props {
  selected: string | null;
  onSelect: (value: string) => void;
}

export function VisaSelector({ selected, onSelect }: Props) {
  const theme = useTheme();
  const { t } = useTranslation();
  const handleSelect = (value: string) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onSelect(value);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
      <View style={styles.header}>
        <Ionicons name="document-text-outline" size={16} color={theme.textSecondary} />
        <Text style={[styles.title, { color: theme.textSecondary }]}>{t('visaTitle')}</Text>
      </View>

      <View style={styles.options}>
        {VISA_OPTIONS.map((option) => {
          const isActive = selected === option.value;
          return (
            <Pressable
              key={option.value}
              onPress={() => handleSelect(option.value)}
              style={[
                styles.option,
                { borderColor: theme.separator },
                isActive && styles.optionActive,
              ]}>
              {isActive && (
                <View style={styles.optionCheck}>
                  <Ionicons name="checkmark" size={10} color={Colors.white} />
                </View>
              )}
              <Text style={[styles.optionDays, { color: theme.text }, isActive && styles.optionDaysActive]}>
                {option.value}
              </Text>
              <Text style={[styles.optionUnit, { color: theme.textMuted }, isActive && styles.optionUnitActive]}>
                {t('days')}
              </Text>
              <Text style={[styles.optionPrice, { color: theme.textSecondary }, isActive && styles.optionPriceActive]}>
                {`${option.price}€`}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[600],
  },
  options: {
    flexDirection: 'row',
    gap: 10,
  },
  option: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.dark[100],
    alignItems: 'center',
    position: 'relative',
  },
  optionActive: {
    borderColor: Colors.dark[800],
    backgroundColor: Colors.dark[800],
  },
  optionCheck: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.coral[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionDays: {
    fontSize: 22,
    fontFamily: Fonts.heading.bold,
    color: Colors.dark[700],
  },
  optionDaysActive: {
    color: Colors.white,
  },
  optionUnit: {
    fontSize: 12,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
    marginBottom: 6,
  },
  optionUnitActive: {
    color: 'rgba(255,255,255,0.6)',
  },
  optionPrice: {
    fontSize: 13,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[500],
  },
  optionPriceActive: {
    color: Colors.white,
  },
});
