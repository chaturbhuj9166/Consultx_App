import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import HistoryScreen from '../screens/HistoryScreen';
import { colors } from '../utils/theme';

const Tab = createBottomTabNavigator();

const icon = (label) => ({ color }) => (
  <Text style={{ color, fontSize: 14, fontWeight: '900' }}>{label}</Text>
);

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.panel,
          borderTopColor: colors.border,
          height: 68,
          paddingBottom: 10,
          paddingTop: 8
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700'
        }
      }}
    >
      <Tab.Screen name="Dashboard" component={HomeScreen} options={{ tabBarIcon: icon('IN') }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ tabBarIcon: icon('LOG') }} />
    </Tab.Navigator>
  );
}
