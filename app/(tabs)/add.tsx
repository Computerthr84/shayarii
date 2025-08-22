import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { AddEntry } from '../../src/screens/AddEntry';
import { Login } from '../../src/screens/Login';
import { onAuthChange, getCurrentUser } from '../../src/services/auth';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
    </Stack.Navigator>
  );
}

function AddStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AddEntryScreen" component={AddEntry} />
    </Stack.Navigator>
  );
}

export default function AddTab() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set initial user state
    setUser(getCurrentUser());
    
    const unsubscribe = onAuthChange((user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return <View style={styles.container} />;
  }

  return (
    <NavigationContainer independent={true}>
      {user ? <AddStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
});