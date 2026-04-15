import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LayoutDashboard, PenTool, Youtube, Info } from 'lucide-react-native';
import { Colors } from './src/theme/colors';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import ToolsHub from './src/screens/ToolsHub';
import VideoFeed from './src/screens/VideoFeed';
import AboutScreen from './src/screens/AboutScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: Colors.background,
            borderTopColor: Colors.border,
            borderTopWidth: 1,
            height: 85,
            paddingBottom: 25,
            paddingTop: 10,
          },
          tabBarActiveTintColor: Colors.durantaYellow,
          tabBarInactiveTintColor: Colors.textMuted,
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'Home') return <LayoutDashboard color={color} size={size} />;
            if (route.name === 'Tools') return <PenTool color={color} size={size} />;
            if (route.name === 'Feed') return <Youtube color={color} size={size} />;
            if (route.name === 'About') return <Info color={color} size={size} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Tools" component={ToolsHub} />
        <Tab.Screen name="Feed" component={VideoFeed} />
        <Tab.Screen name="About" component={AboutScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
