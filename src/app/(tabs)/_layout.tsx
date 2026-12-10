import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: 'Campus Cafe' }}
      />

      <Tabs.Screen
        name="about"
        options={{ title: 'About' }}
      />
    </Tabs>
  );
}