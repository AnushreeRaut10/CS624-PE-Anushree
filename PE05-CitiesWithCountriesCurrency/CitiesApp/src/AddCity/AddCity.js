
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import uuid from 'react-native-uuid';

export default function AddCity({ addCity }) {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!name.trim() || !country.trim()) {
      setError('Please enter both city and country.');
      return;
    }

    addCity({
      id: String(uuid.v4()),
      name: name.trim(),
      country: country.trim(),
    });

    setName('');
    setCountry('');
    setError('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cities</Text>

      <TextInput
        style={styles.input}
        placeholder="City Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Country Name"
        value={country}
        onChangeText={setCountry}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Add City</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1976D2',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    color: 'white',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 4,
  },
  button: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 4,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
  },
  error: {
    color: '#fff',
    marginBottom: 12,
    fontWeight: 'bold',
  },
});
