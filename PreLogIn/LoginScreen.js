import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import facebookIcon from '../assets/Images/facebookIcon.png';
import googleIcon from '../assets/Images/googleIcon.png';
import twitterIcon from '../assets/Images/twitterIcon.png';
import { useNavigation } from '@react-navigation/native';
import UserStorage from '../UserData/UserStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = () => {

  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  const handleValidation = async () => {
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (email.trim() === '') {
      Alert.alert('Email', 'Email field cannot be empty');
      return;
    }

    if (!emailRegex.test(email)) {
      Alert.alert('Email', 'Please enter a valid email address');
      return;
    }

    if (password.trim() === '') {
      Alert.alert('Password', 'Password field cannot be empty');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Password', 'Password must be at least 6 characters');
      return;
    }

    const users = await UserStorage.getUsers()

    const user = users.some((user) => user.email === email && user.password === password)
    if (!user) {
      Alert.alert('Log in', 'Credential is invalid')
      return
    }
    // for (const user of users) {
    // }

          try {
        await AsyncStorage.setItem('isLogin', 'true');
        console.log('✅ Successfully logged in, isLogin saved!');
      } catch (error) {
        console.log('❌ Error saving isLogin:', error);
      }
    navigation.navigate('MainTab')
  }

  return (
    <View style={styles.container}>
      <Image source={require('../assets/Images/logo.png')} />
      <Text style={styles.disriptionText}>Please enter your e-mail address</Text>
      <Text style={styles.disriptionText}>and enter password</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}

      />
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Enter your password"
          secureTextEntry={!secure}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setSecure(!secure)} style={styles.eyeIcon}>
          <Image
            source={
              secure
                ? require('../assets/Images/eyeIcon.png')
                : require('../assets/Images/eyeOffIcon.png')
            }
            style={{ width: 24, height: 24, tintColor: 'gray' }}
          />
        </TouchableOpacity>

      </View>

      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgotButton}>Forgot password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginButton} onPress={handleValidation}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      {/* <TouchableOpacity onPress={ () => navigation.navigate('Hooks')}>
        <Text>Hooks</Text>
      </TouchableOpacity> */}

      <View style={styles.dontHaveAccountHorizontal}>
        <Text style={{ color: 'gray' }}>Don't have an account?</Text>

        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={{ color: 'blue' }}>Sign Up</Text>
        </TouchableOpacity>

      </View>

      {/* <View style={styles.horizontalContainer}>
        <CustomButton icon={facebookIcon} />
        <CustomButton icon={googleIcon} />
        <CustomButton icon={twitterIcon} />
      </View> */}

    </View>
  );
};

function CustomButton({ icon }) {
  return (
    <View>
      <Image style={styles.button} source={icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  disriptionText: {
    fontSize: 15,
    textAlign: 'center',
    color: 'lightgray'
  },

  inputContainer: {
    // backgroundColor: 'red',
    flexDirection: 'row',
    borderRadius: 25,
    height: 50,
    alignItems: 'center',
  },
  eyeIcon: {
    padding: 5,
  },

  input: {
    backgroundColor: '#dcdcdc40',
    height: 50,
    borderRadius: 25,
    fontSize: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,

    width: "90%",
    marginTop: 20
  },
  button: {
    backgroundColor: 'lightgray',
    width: 40,
    height: 40,
    borderRadius: 20,
    padding: 10,
  },
  passwordContainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dcdcdc40',
    borderRadius: 25,
    marginTop: 20,
    paddingHorizontal: 20,
    height: 50,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
  },
  eyeIcon: {
    marginLeft: 10,
  },
  buttonContainerView: {
    backgroundColor: 'lightgray',
    width: 50,
    height: 50,
    borderRadius: 25,
    padding: 10,
  },

  forgotButton: {
    color: '#3f3ff1ff',
    position: 'absolute',
    // marginTop: 20,
    margin: 50

  },
  loginButton: {
    backgroundColor: 'black',
    padding: 12,
    borderRadius: 10,
    width: 200,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    bottom: -200,
    marginBottom: 220,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    // Android shadow
    elevation: 10,
  },

  loginText: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold'
  },
  horizontalContainer: {
    gap: 20,
    flexDirection: 'row',
    alignItems: 'center',
    bottom: -20,
    position: 'absolute',

  },
  dontHaveAccountHorizontal: {
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
    // bottom: -20,
  }
});

export default LoginScreen;
