
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import uuid from 'react-native-uuid';

export default function AddCountry({ addCountry }) {
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState('');

  const handleSubmit = () => {
    if (!name.trim() || !currency.trim()) {
      Alert.alert('Error', 'Enter country and currency');
      return;
    }

    addCountry({
      id: String(uuid.v4()),
      name: name.trim(),
      currency: currency.trim(),
    });

    setName('');
    setCurrency('');
    Alert.alert('Success', 'Country added!');
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#1976D2', justifyContent: 'center' }}>
      <Text style={{ fontSize: 30, color: 'white', textAlign: 'center' }}>
        Countries
      </Text>

      <TextInput
        placeholder="Country Name"
        value={name}
        onChangeText={setName}
        style={{ backgroundColor: 'white', padding: 12, marginTop: 20 }}
      />

      <TextInput
        placeholder="Currency"
        value={currency}
        onChangeText={setCurrency}
        style={{ backgroundColor: 'white', padding: 12, marginTop: 10 }}
      />

      <TouchableOpacity onPress={handleSubmit} style={{ padding: 15, backgroundColor: '#444', marginTop: 10 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Add Country</Text>
      </TouchableOpacity>
    </View>
  );
}
