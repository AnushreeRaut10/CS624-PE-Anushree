
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Switch,
  StyleSheet,
  Alert,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Reusable blue heading
function Heading({ title }) {
  return (
    <View style={styles.heading}>
      <Text style={styles.headingText}>{title}</Text>
    </View>
  );
}

// Display all cities
function CitiesScreen({ navigation, cities }) {
  return (
    <View style={styles.container}>
      <Heading title="Cities" />

      <FlatList
        data={cities}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No saved cities!</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() =>
              navigation.navigate('City', { city: item })
            }
          >
            <Text style={styles.itemTitle}>{item.name}</Text>
            <Text style={styles.itemSubtitle}>{item.country}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// Individual city details
function CityScreen({ route }) {
  const { city } = route.params;

  return (
    <View style={styles.container}>
      <Heading title="City" />

      <View style={styles.listItem}>
        <Text style={styles.itemTitle}>{city.name}</Text>
        <Text style={styles.itemSubtitle}>
          Country: {city.country}
        </Text>
      </View>
    </View>
  );
}

// Form to add a city
function AddCityScreen({ addCity }) {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');

  const handleAdd = () => {
    if (!name.trim() || !country.trim()) {
      Alert.alert('Error', 'Please enter city and country.');
      return;
    }

    addCity(name.trim(), country.trim());
    setName('');
    setCountry('');
    Alert.alert('Success', 'City added successfully!');
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.formTitle}>Cities</Text>

      <TextInput
        style={styles.input}
        placeholder="City name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Country name"
        value={country}
        onChangeText={setCountry}
      />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>Add City</Text>
      </TouchableOpacity>
    </View>
  );
}


function CountriesScreen({ navigation, countries }) {
  return (
    <View style={styles.container}>
      <Heading title="Countries" />

      <FlatList
        data={countries}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No saved countries!</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() =>
              navigation.navigate('Country', {
                countryId: item.id,
              })
            }
          >
            <Text style={styles.itemTitle}>{item.name}</Text>

            <Text style={styles.itemSubtitle}>
              {item.currencies.length > 0
                ? item.currencies[0].name
                : 'No currency'}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}


function CountryScreen({ route, countries, addCurrency }) {
  const { countryId } = route.params;

  const country = countries.find(
    (item) => item.id === countryId
  );

  const [currencyName, setCurrencyName] = useState('');
  const [currencyInfo, setCurrencyInfo] = useState('');
  const [isUsed, setIsUsed] = useState(true);

  if (!country) {
    return (
      <View style={styles.container}>
        <Text>Country not found.</Text>
      </View>
    );
  }

  const handleAddCurrency = () => {
    if (!currencyName.trim()) {
      Alert.alert('Error', 'Please enter currency name.');
      return;
    }

    addCurrency(countryId, {
      name: currencyName.trim(),
      info: currencyInfo.trim(),
      isUsed: isUsed,
    });

    setCurrencyName('');
    setCurrencyInfo('');
    setIsUsed(true);

    Alert.alert('Success', 'Currency added successfully!');
  };

  return (
    <View style={styles.container}>
      <Heading title="Country" />

      <ScrollView
        contentContainerStyle={styles.countryContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>{country.name}</Text>

        {country.currencies.map((currency) => (
          <View key={currency.id} style={styles.listItem}>
            <Text style={styles.itemTitle}>
              {currency.name}
            </Text>

            <Text style={styles.itemSubtitle}>
              {country.name} - {currency.name}
            </Text>

            <Text style={styles.itemSubtitle}>
              {currency.isUsed ? 'Used' : 'Not used'}
              {currency.info ? ` - ${currency.info}` : ''}
            </Text>
          </View>
        ))}

        <View style={styles.currencyForm}>
          <Text style={styles.sectionTitle}>Add Currency</Text>

          <TextInput
            style={styles.input}
            placeholder="Currency name"
            value={currencyName}
            onChangeText={setCurrencyName}
          />

          <TextInput
            style={styles.input}
            placeholder="Currency info"
            value={currencyInfo}
            onChangeText={setCurrencyInfo}
          />

          <View style={styles.switchRow}>
            <Text>Currency used in this country?</Text>
            <Switch value={isUsed} onValueChange={setIsUsed} />
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleAddCurrency}
          >
            <Text style={styles.buttonText}>Add Currency</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}


function AddCountryScreen({ addCountry }) {
  const [countryName, setCountryName] = useState('');
  const [currencyName, setCurrencyName] = useState('');

  const handleAddCountry = () => {
    if (!countryName.trim() || !currencyName.trim()) {
      Alert.alert(
        'Error',
        'Please enter country name and currency.'
      );
      return;
    }

    addCountry(countryName.trim(), currencyName.trim());

    setCountryName('');
    setCurrencyName('');

    Alert.alert('Success', 'Country added successfully!');
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.formTitle}>Countries</Text>

      <TextInput
        style={styles.input}
        placeholder="Country name"
        value={countryName}
        onChangeText={setCountryName}
      />

      <TextInput
        style={styles.input}
        placeholder="Currency"
        value={currencyName}
        onChangeText={setCurrencyName}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddCountry}
      >
        <Text style={styles.buttonText}>Add Country</Text>
      </TouchableOpacity>
    </View>
  );
}


function CitiesNavigator({ cities }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Cities"
        options={{ title: 'Cities' }}
      >
        {(props) => (
          <CitiesScreen {...props} cities={cities} />
        )}
      </Stack.Screen>

      <Stack.Screen name="City" component={CityScreen} />
    </Stack.Navigator>
  );
}

function CountriesNavigator({ countries, addCurrency }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Countries"
        options={{ title: 'Countries' }}
      >
        {(props) => (
          <CountriesScreen
            {...props}
            countries={countries}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Country"
        options={{ title: 'Country' }}
      >
        {(props) => (
          <CountryScreen
            {...props}
            countries={countries}
            addCurrency={addCurrency}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}


export default function App() {
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);

  const addCity = (name, country) => {
    const newCity = {
      id: Date.now().toString() + Math.random(),
      name,
      country,
    };

    setCities((previous) => [...previous, newCity]);
  };

  const addCountry = (name, currencyName) => {
    const newCountry = {
      id: Date.now().toString() + Math.random(),
      name,
      currencies: [
        {
          id: Date.now().toString() + Math.random(),
          name: currencyName,
          info: '',
          isUsed: true,
        },
      ],
    };

    setCountries((previous) => [...previous, newCountry]);
  };

  const addCurrency = (countryId, currency) => {
    const newCurrency = {
      ...currency,
      id: Date.now().toString() + Math.random(),
    };

    setCountries((previous) =>
      previous.map((country) => {
        if (country.id !== countryId) {
          return country;
        }

        return {
          ...country,
          currencies: [...country.currencies, newCurrency],
        };
      })
    );
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="CitiesNav"
        screenOptions={{
          tabBarActiveTintColor: '#1976D2',
          tabBarInactiveTintColor: '#777777',
          tabBarLabelStyle: { fontSize: 11 },
        }}
      >
        <Tab.Screen
          name="CitiesNav"
          options={{
            title: 'CitiesNav',
            headerShown: false,
            tabBarLabel: 'Cities',
          }}
        >
          {() => <CitiesNavigator cities={cities} />}
        </Tab.Screen>

        <Tab.Screen
          name="AddCity"
          options={{ title: 'AddCity', tabBarLabel: 'AddCity' }}
        >
          {() => <AddCityScreen addCity={addCity} />}
        </Tab.Screen>

        <Tab.Screen
          name="CountriesNav"
          options={{
            title: 'CountriesNav',
            headerShown: false,
            tabBarLabel: 'Countries',
          }}
        >
          {() => (
            <CountriesNavigator
              countries={countries}
              addCurrency={addCurrency}
            />
          )}
        </Tab.Screen>

        <Tab.Screen
          name="AddCountry"
          options={{
            title: 'AddCountry',
            tabBarLabel: 'AddCountry',
          }}
        >
          {() => <AddCountryScreen addCountry={addCountry} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },

  heading: {
    backgroundColor: '#1976D2',
    padding: 15,
  },

  headingText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  listItem: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderBottomWidth: 2,
    borderBottomColor: '#78B8D4',
    marginBottom: 3,
  },

  itemTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
  },

  itemSubtitle: {
    fontSize: 13,
    color: '#777777',
    marginTop: 4,
  },

  empty: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
    color: '#666666',
  },

  formContainer: {
    flex: 1,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    padding: 20,
  },

  formTitle: {
    fontSize: 32,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#555555',
    padding: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 12,
    color: '#1976D2',
  },

  countryContent: {
    flexGrow: 1,
  },

  currencyForm: {
    backgroundColor: '#1976D2',
    padding: 15,
    marginTop: 'auto',
  },

  switchRow: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
  },
});
