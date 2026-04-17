import { View, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface Props {
  size?: number;
}

export function SkyrolLogo({ size = 28 }: Props) {
  const half = size / 2;
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: half }]}>
      <View style={[styles.topHalf, { height: half - 1, borderTopLeftRadius: half, borderTopRightRadius: half }]} />
      <View style={[styles.divider, { height: 2 }]} />
      <View style={[styles.bottomHalf, { height: half - 1, borderBottomLeftRadius: half, borderBottomRightRadius: half }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  topHalf: {
    backgroundColor: Colors.coral[500],
  },
  divider: {
    backgroundColor: Colors.white,
  },
  bottomHalf: {
    backgroundColor: '#1E1E1E',
  },
});
