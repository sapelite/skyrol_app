import { View, StyleSheet } from 'react-native';
import { SkyrolLogo } from './SkyrolLogo';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/constants/useTheme';

interface Props {
  size?: number;
}

export function BrandDivider({ size = 12 }: Props) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <View style={[styles.line, { backgroundColor: theme.separator }]} />
      <SkyrolLogo size={size} />
      <View style={[styles.line, { backgroundColor: theme.separator }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.dark[50],
  },
});
