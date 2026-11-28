
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Cities from './src/Cities/Cities';
import AddCity from './src/AddCity/AddCity';
import Countries from './src/Countries/Countries';
import AddCountry from './src/AddCountry/AddCountry';

const Tab = createBottomTabNavigator();

export default function App() {
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);

  const addCity = (city) => {
    setCities(previous => [...previous, city]);
  };

  const addCountry = (country) => {
    setCountries(previous => [...previous, country]);
  };

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Cities">
          {() => <Cities cities={cities} />}
        </Tab.Screen>

        <Tab.Screen name="AddCity">
          {() => <AddCity addCity={addCity} />}
        </Tab.Screen>

        <Tab.Screen name="Countries">
          {() => <Countries countries={countries} />}
        </Tab.Screen>

        <Tab.Screen name="AddCountry">
          {() => <AddCountry addCountry={addCountry} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
