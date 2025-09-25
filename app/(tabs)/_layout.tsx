// import React, { useEffect } from 'react';
// import { Tabs } from 'expo-router';
// import {
//   Chrome as Home,
//   Search,
//   Calendar,
//   ChartBar as BarChart2,
//   User,
//   Grid,
// } from 'lucide-react-native';
// import { colors } from '@/src/constants/theme';
// import { useAuth } from '@/src/hooks/useAuth';

// export default function TabLayout() {
//   const { userRole, loading } = useAuth();
//   const isProvider = userRole === 'provider';

//   // ✅ WebSocket setup (demo)
//   useEffect(() => {
//     if (!__DEV__) return;
//     const ws = new WebSocket('ws://localhost:3001'); // Replace with your WebSocket URL
    
//     ws.onopen = () => console.log('✅ WebSocket connected');
//     ws.onmessage = (e) => console.log('📨 WebSocket message:', e.data);
//     ws.onerror = (e) => console.error('❌ WebSocket error:', e);
//     ws.onclose = (e) => console.log('🔌 WebSocket closed:', e.code, e.reason);
    
//     return () => ws.close();
//   }, []);

//   // Shared screen options
//   const sharedScreenOptions = {
//     tabBarActiveTintColor: colors.primary[500],
//     tabBarInactiveTintColor: colors.gray[500],
//     tabBarStyle: {
//       borderTopColor: colors.gray[200],
//       backgroundColor: colors.white,
//       elevation: 0,
//       shadowOpacity: 0.1,
//       height: 60,
//       paddingBottom: 6,
//     },
//     tabBarLabelStyle: {
//       fontFamily: 'Inter-Medium',
//       fontSize: 12,
//     },
//     headerShown: false,
//   } as const;

//   if (loading) return null;

//   return (
//     <Tabs key={isProvider ? 'provider-tabs' : 'client-tabs'} screenOptions={sharedScreenOptions}>
//       <Tabs.Screen
//         name="index"
//         options={{
//           title: isProvider ? 'Dashboard' : 'Home',
//           tabBarIcon: ({ color }) => <Home size={22} color={color} />,
//         }}
//       />
//       <Tabs.Screen
//         name="search"
//         options={{
//           title: 'Search',
//           tabBarIcon: ({ color }) => <Search size={22} color={color} />,
//         }}
//       />
//       <Tabs.Screen
//         name="listings"
//         options={{
//           href: isProvider ? undefined : null,
//           title: 'My Listings',
//           tabBarIcon: ({ color }) => <Grid size={22} color={color} />,
//         }}
//       />
//       <Tabs.Screen
//         name="earnings"
//         options={{
//           href: isProvider ? undefined : null,
//           title: 'Earnings',
//           tabBarIcon: ({ color }) => <BarChart2 size={22} color={color} />,
//         }}
//       />
//       <Tabs.Screen
//         name="profile"
//         options={{
//           title: 'Profile',
//           tabBarIcon: ({ color }) => <User size={22} color={color} />,
//         }}
//       />
//     </Tabs>
//   );
// }
import React from 'react';
import { Tabs } from 'expo-router';
import {
  Chrome as Home,
  Search,
  ChartBar as BarChart2,
  User,
  Grid,
} from 'lucide-react-native';
import { colors } from '@/src/constants/theme';
import { useAuth } from '@/src/hooks/useAuth';

export default function TabLayout() {
  const { userRole, loading } = useAuth();
  const isProvider = userRole === 'provider';

  // Avoid rendering tabs until auth is resolved
  if (loading) return null;

  const sharedScreenOptions = {
    tabBarActiveTintColor: colors.primary[500],
    tabBarInactiveTintColor: colors.gray[500],
    tabBarStyle: {
      borderTopColor: colors.gray[200],
      backgroundColor: colors.white,
      elevation: 0,
      shadowOpacity: 0.1,
      height: 60,
      paddingBottom: 6,
    },
    tabBarLabelStyle: {
      fontFamily: 'Inter-Medium',
      fontSize: 12,
    },
    headerShown: false,
  } as const;

  return (
    <Tabs key={isProvider ? 'provider-tabs' : 'client-tabs'} screenOptions={sharedScreenOptions}>
      <Tabs.Screen
        name="index"
        options={{
          title: isProvider ? 'Dashboard' : 'Home',
          tabBarIcon: ({ color }) => <Home size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Search size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="listings"
        options={{
          href: isProvider ? undefined : null,
          title: 'My Listings',
          tabBarIcon: ({ color }) => <Grid size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="earnings"
        options={{
          href: isProvider ? undefined : null,
          title: 'Earnings',
          tabBarIcon: ({ color }) => <BarChart2 size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="notifications-screen"
        options={{
          href: null, // Hide from tab bar
          title: 'Notifications',
        }}
      />
    </Tabs>
  );
}
