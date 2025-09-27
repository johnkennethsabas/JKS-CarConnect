import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { auth, db } from '../../firebase';

export default function CarPartList() {
  const [carParts, setCarParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchCarParts = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const user = auth.currentUser;
        if (!user) {
          setErrorMsg('User not logged in.');
          setCarParts([]);
          setLoading(false);
          return;
        }
        const q = query(collection(db, 'carParts'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCarParts(data);
      } catch (error) {
        setErrorMsg('Failed to load car parts.');
      } finally {
        setLoading(false);
      }
    };
    fetchCarParts();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/carParts/edit', params: { id: item.id } })}
    >
      <Text style={styles.title}>{item.partName}</Text>
      <Text style={styles.desc}>Maintenance: {item.maintenance}</Text>
      <Text style={styles.price}>Price: ${item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/home1')}>
        <Text style={styles.homeButtonText}>◀ Back</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>My Car Parts</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#ffd700" style={styles.loading} />
      ) : errorMsg ? (
        <Text style={styles.error}>{errorMsg}</Text>
      ) : carParts.length === 0 ? (
        <Text style={styles.emptyText}>You have no car parts yet. Start adding some!</Text>
      ) : (
        <FlatList
          data={carParts}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b71c1c',
    padding: 20,
    paddingTop: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffd700',
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#b71c1c',
  },
  desc: {
    fontSize: 14,
    color: '#333',
    marginTop: 6,
  },
  price: {
    fontSize: 14,
    color: '#333',
    marginTop: 4,
    fontWeight: 'bold',
  },
  loading: {
    marginTop: 40,
  },
  error: {
    color: '#ffd700',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
  emptyText: {
    fontSize: 16,
    color: '#ffd700',
    textAlign: 'center',
    marginTop: 30,
  },
  homeButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#ffd700aa',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    elevation: 2,
    zIndex: 10,
  },
  homeButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#b71c1c',
  },
});
