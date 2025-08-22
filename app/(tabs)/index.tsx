import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Home } from '../../src/screens/Home';
import { Login } from '../../src/screens/Login';
import { Signup } from '../../src/screens/Signup';
import { ViewEntry } from '../../src/screens/ViewEntry';
import { onAuthChange, getCurrentUser } from '../../src/services/auth';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
    </Stack.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={Home} />
      <Stack.Screen name="ViewEntry" component={ViewEntry} />
    </Stack.Navigator>
  );
}

export default function HomeTab() {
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
      {user ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
});