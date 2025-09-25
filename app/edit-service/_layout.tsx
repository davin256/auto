// import React, { useEffect } from 'react';
// import { Tabs } from 'expo-router';
// import {
//   Chrome as Home,
//   Search,
//   Calendar,
//   ChartBar as BarChart2,
//   User,
// } from 'lucide-react-native';
// import { colors } from '@/src/constants/theme';
// import { useAuth } from '@/src/hooks/useAuth';

// export default function TabLayout() {
//   const { userRole } = useAuth();
//   const isProvider = userRole === 'provider';

//   // ✅ WebSocket setup
//   useEffect(() => {
//     const ws = new WebSocket('wss://example.com'); // 🔁 Replace with your actual WebSocket URL

//     ws.onopen = () => {
//       console.log('✅ WebSocket connected');
//     };

//     ws.onmessage = (event: MessageEvent) => {
//       console.log('📨 Message from server:', event.data);
//     };

//     ws.onerror = (event: Event) => {
//       console.error('❌ WebSocket error:', event);
//     };

//     ws.onclose = (event: CloseEvent) => {
//       console.log('🔌 WebSocket closed:', event.code, event.reason);
//     };

//     return () => {
//       ws.close();
//     };
//   }, []);

//   return (
//     <Tabs
//       screenOptions={{
//         tabBarActiveTintColor: colors.primary[500],
//         tabBarInactiveTintColor: colors.gray[500],
//         tabBarStyle: {
//           borderTopColor: colors.gray[200],
//           backgroundColor: colors.white,
//           elevation: 0,
//           shadowOpacity: 0.1,
//           height: 60,
//           paddingBottom: 6,
//         },
//         tabBarLabelStyle: {
//           fontFamily: 'Inter-Medium',
//           fontSize: 12,
//         },
//         headerShown: false,
//       }}
//     >
//       <Tabs.Screen
//         name="index"
//         options={{
//           title: isProvider ? 'Dashboard' : 'Home',
//           tabBarIcon: ({ color }) => <Home size={22} color={color} />,
//         }}
//       />

//       <Tabs.Screen
//         name="services"
//         options={{
//           title: isProvider ? 'My Services' : 'Services',
//           tabBarIcon: ({ color }) => <Search size={22} color={color} />,
//         }}
//       />

//       <Tabs.Screen
//         name="bookings"
//         options={{
//           title: 'Bookings',
//           tabBarIcon: ({ color }) => <Calendar size={22} color={color} />,
//         }}
//       />

//       {isProvider && (
//         <Tabs.Screen
//           name="earnings"
//           options={{
//             title: 'Earnings',
//             tabBarIcon: ({ color }) => <BarChart2 size={22} color={color} />,
//           }}
//         />
//       )}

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
import { Chrome as Home, Search, Calendar, ChartBar as BarChart2, User } from 'lucide-react-native';
import { colors } from '@/src/constants/theme';
import { useAuth } from '@/src/hooks/useAuth';

export default function TabLayout() {
  const { userRole } = useAuth();
  const isProvider = userRole === 'provider';

  return (
    <Tabs
      screenOptions={{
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
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: isProvider ? 'Dashboard' : 'Home',
          tabBarIcon: ({ color }) => <Home size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          title: isProvider ? 'My Services' : 'Services',
          tabBarIcon: ({ color }) => <Search size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookings',
          tabBarIcon: ({ color }) => <Calendar size={22} color={color} />,
        }}
      />
      {isProvider && (
        <Tabs.Screen
          name="earnings"
          options={{
            title: 'Earnings',
            tabBarIcon: ({ color }) => <BarChart2 size={22} color={color} />,
          }}
        />
      )}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User size={22} color={color} />,
        }}
      />
    </Tabs>
  );
}
