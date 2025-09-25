import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { supabase } from '@/src/services/supabase'; 

export default function Index() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      checkUser();
    }, 3000); // simulate delay

    return () => clearTimeout(timeout);
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    const role = user?.user_metadata?.role;

    switch (role) {
      case 'client':
        router.replace('/(client)');
        break;
      case 'provider':
        router.replace('/(provider)');
        break;
      default:
        router.replace('/welcome');
        break;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.text}>Welcome To Auto Swift</Text>
      <ActivityIndicator size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 24,
  },
  text: {
    marginBottom: 24,
    fontSize: 18,
    textAlign: 'center',
  },
});
