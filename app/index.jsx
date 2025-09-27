import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace('/login');
    }, 1000); // Slight delay for splash effect

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CarConnect</Text>
      <ActivityIndicator size="large" color="#ffd700" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#b71c1c', // Ferrari red
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffd700', // Ferrari yellow
  },
});
