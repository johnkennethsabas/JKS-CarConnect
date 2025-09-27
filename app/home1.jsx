import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { Button, StyleSheet, Text, View } from 'react-native';
import { auth } from '../firebase';

export default function Home() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to CarConnect!</Text>

      <View style={styles.buttonGroup}>
        <View style={styles.buttonWrapper}>
          <Button
            title="View Car Parts"
            onPress={() => router.push('carParts/list')}
            color="#ffd700"
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="Add Car Part"
            onPress={() => router.push('carParts/add')}
            color="#ffd700"
          />
        </View>
      </View>

      <View style={styles.logoutButton}>
        <Button title="Logout" color="#ff0000" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#b71c1c', // Ferrari red
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
    color: '#ffd700', // Ferrari yellow
  },
  buttonGroup: {
    width: '100%',
    gap: 12,
    marginBottom: 40,
  },
  buttonWrapper: {
    marginVertical: 6,
  },
  logoutButton: {
    marginTop: 24,
    width: '100%',
  },
});
