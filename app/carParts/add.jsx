import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { auth, db } from '../../firebase';

export default function AddCarPart() {
  const [partName, setPartName] = useState('');
  const [maintenance, setMaintenance] = useState('');
  const [price, setPrice] = useState('');
  const router = useRouter();

  const handleAdd = async () => {
    if (!partName || !maintenance || !price) {
      return alert('All fields are required');
    }

    try {
      await addDoc(collection(db, 'carParts'), {
        userId: auth.currentUser.uid,
        partName,
        maintenance,
        price: parseFloat(price),
        createdAt: serverTimestamp(),
      });
      router.push('/carParts/list');
    } catch (error) {
      alert('Error adding car part: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Car Part</Text>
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
        <Button title="Add Car Part" onPress={handleAdd} color="#ffd700" />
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
    backgroundColor: '#b71c1c', // Ferrari red
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#ffd700', // Ferrari yellow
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
