import { useLocalSearchParams, useRouter } from 'expo-router';
import { deleteDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { db } from '../../firebase';

export default function EditCarPart() {
  const { id } = useLocalSearchParams();
  const [partName, setPartName] = useState('');
  const [maintenance, setMaintenance] = useState('');
  const [price, setPrice] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadCarPart = async () => {
      const ref = doc(db, 'carParts', id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setPartName(data.partName);
        setMaintenance(data.maintenance);
        setPrice(data.price?.toString() || '');
      } else {
        alert('Car part not found');
        router.back();
      }
    };
    loadCarPart();
  }, []);

  const handleUpdate = async () => {
    const ref = doc(db, 'carParts', id);
    await updateDoc(ref, {
      partName,
      maintenance,
      price: parseFloat(price),
    });
    router.push('/carParts/list');
  };

  const handleDelete = async () => {
    const ref = doc(db, 'carParts', id);
    await deleteDoc(ref);
    router.push('/carParts/list');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Car Part</Text>
      <TextInput
        placeholder="Part Name"
        value={partName}
        onChangeText={setPartName}
        style={styles.input}
        placeholderTextColor="#ffd700"
      />
      <TextInput
        placeholder="Maintenance Schedule"
        value={maintenance}
        onChangeText={setMaintenance}
        style={styles.input}
        placeholderTextColor="#ffd700"
      />
      <TextInput
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        style={styles.input}
        keyboardType="numeric"
        placeholderTextColor="#ffd700"
      />
      <View style={styles.buttonContainer}>
        <Button title="Update" onPress={handleUpdate} color="#ffd700" />
      </View>
      <View style={{ height: 10 }} />
      <View style={styles.buttonContainer}>
        <Button title="Delete" color="#ff0000" onPress={handleDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#b71c1c',
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#ffd700',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#ffd700',
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
    backgroundColor: '#fff',
    color: '#000',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 6,
    overflow: 'hidden',
  },
});
