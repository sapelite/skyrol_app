import { useState } from 'react';
import { Pressable, Text, View, StyleSheet, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Pack } from '@/types';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { getPackContent } from '@/lib/packTranslations';

const COLOR_MAP: Record<string, string> = {
  'pack-kit-base': Colors.pack.kitBase,
  'pack-entrepreneur': Colors.pack.entrepreneur,
  'pack-family': Colors.pack.family,
  'pack-expat': Colors.pack.expat,
};

const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  'kit-base': 'sparkles-outline',
  entrepreneur: 'rocket-outline',
  family: 'people-outline',
  expat: 'briefcase-outline',
};

interface Props {
  pack: Pack;
  isSelected: boolean;
  onPress: () => void;
}

export function PackCard({ pack, isSelected, onPress }: Props) {
  const [showAll, setShowAll] = useState(false);
  const theme = useTheme();
  const { t, lang } = useTranslation();
  const content = getPackContent(pack.id, lang);
  const accentColor = COLOR_MAP[pack.color] || Colors.coral[500];
  const iconName = ICON_MAP[pack.id] || 'gift-outline';

  const handlePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onPress();
  };

  const visibleFeatures = showAll ? content.features : content.features.slice(0, 4);

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.separator, shadowColor: theme.shadow },
        isSelected && { borderColor: accentColor },
        pressed && { opacity: 0.95 },
      ]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: accentColor + '12' }]}>
          <Ionicons name={iconName} size={22} color={accentColor} />
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.name, { color: theme.text }]}>{content.name}</Text>
          {pack.isQuote ? (
            <Text style={[styles.priceText, { color: accentColor }]}>{t('customQuote')}</Text>
          ) : (
            <Text style={styles.priceRow}>
              <Text style={[styles.priceFrom, { color: theme.textMuted }]}>{t('from')} </Text>
              <Text style={[styles.priceValue, { color: accentColor }]}>{pack.price}€</Text>
            </Text>
          )}
        </View>
        {isSelected ? (
          <View style={[styles.checkBadge, { backgroundColor: accentColor }]}>
            <Ionicons name="checkmark" size={16} color={Colors.white} />
          </View>
        ) : (
          <View style={[styles.addBadge, { borderColor: theme.separator }]}>
            <Ionicons name="add" size={18} color={theme.textSecondary} />
          </View>
        )}
      </View>

      {/* Description */}
      <Text style={[styles.description, { color: theme.textSecondary }]}>{content.description}</Text>

      {/* Features */}
      <View style={styles.featuresList}>
        {visibleFeatures.map((feature, i) => (
          <View key={i} style={styles.featureRow}>
            <Ionicons name="checkmark" size={14} color={accentColor} />
            <Text style={[styles.featureText, { color: theme.textSecondary }]} numberOfLines={2}>{feature}</Text>
          </View>
        ))}
        {content.features.length > 4 && (
          <Pressable
            onPress={(e) => { e.stopPropagation(); setShowAll(!showAll); }}
            style={styles.showMore}>
            <Text style={[styles.showMoreText, { color: accentColor }]}>
              {showAll ? t('showLess') : `+${content.features.length - 4} ${t('showMore')}`}
            </Text>
          </Pressable>
        )}
      </View>

      {/* Contact for quote packs */}
      {isSelected && pack.isQuote && (
        <View style={[styles.contactRow, { backgroundColor: accentColor + '08' }]}>
          <Ionicons name="chatbubbles-outline" size={16} color={accentColor} />
          <Text style={[styles.contactText, { color: accentColor }]}>
            {t('personalizedQuote')}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    marginBottom: 14,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[800],
  },
  priceRow: {
    marginTop: 2,
  },
  priceFrom: {
    fontSize: 13,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
  },
  priceValue: {
    fontSize: 17,
    fontFamily: Fonts.heading.bold,
  },
  priceText: {
    fontSize: 13,
    fontFamily: Fonts.heading.semiBold,
    marginTop: 2,
  },
  checkBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.dark[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  description: {
    fontSize: 14,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[400],
    marginTop: 12,
    marginBottom: 14,
    lineHeight: 20,
  },
  featuresList: {
    gap: 8,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  featureText: {
    fontSize: 14,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[600],
    flex: 1,
    lineHeight: 20,
  },
  showMore: {
    paddingTop: 6,
  },
  showMoreText: {
    fontSize: 13,
    fontFamily: Fonts.body.semiBold,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
    padding: 14,
    borderRadius: 12,
  },
  contactText: {
    fontSize: 13,
    fontFamily: Fonts.body.medium,
    flex: 1,
  },
});
