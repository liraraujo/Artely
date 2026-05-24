import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/screens/perfiluser/login';
import Cad from './src/screens/perfiluser/CreatCont';
import Rotas from './src/navigation/rotas';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <AppWithNavigation />
    </NavigationContainer>
  );
}

function AppWithNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Cadastro" component={Cad} />
      <Stack.Screen name="Rotas" component={Rotas} />
    </Stack.Navigator>
  );
}
