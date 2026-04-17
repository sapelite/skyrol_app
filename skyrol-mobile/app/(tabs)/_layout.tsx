import { Tabs } from 'expo-router';
import { FloatingTabBar } from '@/components/FloatingTabBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="packs" />
      <Tabs.Screen name="guide" />
      <Tabs.Screen name="bookings" />
      <Tabs.Screen
        name="cart"
        options={{ href: null }}
      />
    </Tabs>
  );
}
