
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function Cities({ cities = [] }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={cities}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          <Text style={styles.empty}>No saved cities!</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>
              {item.name || item.city}
            </Text>
            <Text style={styles.country}>
              {item.country}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  country: {
    fontSize: 16,
    color: '#666',
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    color: '#777',
  },
});
