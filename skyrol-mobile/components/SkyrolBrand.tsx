import { View, Text, StyleSheet } from 'react-native';
import { SkyrolLogo } from './SkyrolLogo';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';

interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SIZES = {
  sm: { logo: 13, font: 14, letter: 1.5, gap: 2 },
  md: { logo: 17, font: 20, letter: 2, gap: 3 },
  lg: { logo: 22, font: 26, letter: 2.5, gap: 4 },
  xl: { logo: 34, font: 38, letter: 3, gap: 5 },
};

export function SkyrolBrand({ size = 'md' }: Props) {
  const s = SIZES[size];
  const theme = useTheme();

  const textStyle = {
    fontFamily: Fonts.heading.semiBold,
    fontSize: s.font,
    letterSpacing: s.letter,
    color: theme.text,
    includeFontPadding: false,
  };

  return (
    <View style={styles.row}>
      <Text allowFontScaling={false} style={textStyle}>SKYR</Text>
      <View style={{ marginLeft: s.gap * 0.3, marginRight: s.gap }}>
        <SkyrolLogo size={s.logo} />
      </View>
      <Text allowFontScaling={false} style={textStyle}>L</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
