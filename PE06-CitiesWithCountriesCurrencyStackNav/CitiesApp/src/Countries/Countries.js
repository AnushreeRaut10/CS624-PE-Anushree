
import React from 'react';
import {
  View,
  Text,
  FlatList,
} from 'react-native';

export default function Countries({ countries }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
      {countries.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 100 }}>
          No saved countries!
        </Text>
      ) : (
        <FlatList
          data={countries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ padding: 15, borderBottomWidth: 1, borderColor: '#DDD' }}>
              <Text style={{ fontWeight: 'bold', fontSize: 18 }}>
                {item.name}
              </Text>
              <Text>{item.currency}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
