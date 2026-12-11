import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { colors } from '../../theme';

const tabs = [
  { name: 'index', title: 'Today', icon: 'today-outline' },
  { name: 'week', title: 'Week', icon: 'calendar-outline' },
  { name: 'learners', title: 'Learners', icon: 'people-outline' },
  { name: 'missed', title: 'Missed', icon: 'close-circle-outline' },
  { name: 'settings', title: 'Settings', icon: 'settings-outline' },
];

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.outline },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      {tabs.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarIcon: ({ color, size }) => <Ionicons name={t.icon} size={size} color={color} />,
          }}
        />
      ))}
    </Tabs>
  );
}
