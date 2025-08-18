import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState, useEffect } from 'react';

import LoginScreen from './PreLogIn/LoginScreen';
import WelcomeScreen from './PreLogIn/WelcomeScreen';
import OnboardingScreen from './PreLogIn/OnboardingScreen';
import SignUpScreen from './PreLogIn/SignUpScreen.js';
import ForgotPasswordScreen from './PreLogIn/ForgotPasswordScreen.js';
import MainTab from './Tabbar/MainTab.js';
import UserDetailScreen from './Screens/UserDetailScreen.js';
import VerifyOTPScreen from './PreLogIn/VerifyOTPScreen.js';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Provider } from 'react-redux';
import { store } from './Screens/store.js';

const Stack = createNativeStackNavigator();

function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkStatus = async () => {
      const onboarding = await AsyncStorage.getItem('completeOnboarding');
      const login = await AsyncStorage.getItem('isLogin');

      if (!onboarding || onboarding !== 'true') {
        setInitialRoute('Welcome')
      } else if (!login || login !== 'true') {
        setInitialRoute('Login')
      } else {
        setInitialRoute('MainTab')
      }
    };

    checkStatus();
  }, []);

  if (!initialRoute) {
    return null; // or loading spinner
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName={initialRoute}>
            <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: 'WELCOME', headerBackVisible: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'LOGIN', headerBackVisible: false }} />
            <Stack.Screen name="Signup" component={SignUpScreen} options={{ title: 'Sign Up', headerBackVisible: false }} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: 'Forgot Password' }} />
            <Stack.Screen name="VerifyOTP" component={VerifyOTPScreen} options={{ title: 'Verify OTP' }} />
            <Stack.Screen name="MainTab" component={MainTab} options={{ headerShown: false }} />
            <Stack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: 'User Detail' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
