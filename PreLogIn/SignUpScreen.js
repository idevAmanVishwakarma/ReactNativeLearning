import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import facebookIcon from '../assets/Images/facebookIcon.png';
import googleIcon from '../assets/Images/googleIcon.png';
import twitterIcon from '../assets/Images/twitterIcon.png';
import eyeIcon from '../assets/Images/eyeIcon.png';
import eyeOffIcon from '../assets/Images/eyeOffIcon.png';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Keyboard, TouchableWithoutFeedback } from 'react-native';
import UserStorage from '../UserData/UserStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignUpScreen = () => {
  const navigation = useNavigation();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [age, setAge] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const validateAndSignUp = async () => {

    if (fullName.trim() === '') {
      Alert.alert('Name', 'Please enter full name')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (email.trim() === '') {
      Alert.alert('Email', 'Please enter email')
      return
    }
    if (!emailRegex.test(email)) {
      Alert.alert('Email', 'Please enter a valid email address')
      return
    }

    if (password.length < 6) {
      Alert.alert('Password', 'Password must be at least 6 characters long')
      return
    }

    if (password !== confirmPassword) {
      Alert.alert('Confirm Passwords', 'Passwords do not match')
      return
    }

    if (age.trim() === '') {
      Alert.alert('Email', 'Please enter age')
      return
    }
    if (isNaN(age) || parseInt(age) <= 0) {
      Alert.alert('Age', 'Please enter a valid age')
      return
    }
    saveNewUser()
  };

  const saveNewUser = async () => {
    try {

      const users = await UserStorage.getUsers();

      const userExists = users.some((user) => user.email === email);

      if (userExists) {
        Alert.alert('Error', 'This user already exists.');
        return;
      }

      await UserStorage.addUser({
        name: fullName,
        email: email,
        age: age,
        gender: 'Male',
        password: password
      })
      console.log('User saved!')

      try {
        await AsyncStorage.setItem('isLogin', 'true');
        console.log('✅ Successfully logged in, isLogin saved!');
      } catch (error) {
        console.log('❌ Error saving isLogin:', error);
      }

      // navigation.navigate('MainTab');
      navigation.reset({
  index: 0,
  routes: [{ name: 'MainTab' }],
});


    } catch (error) {
      console.error('Failed to save user:', error.message)
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

      <View style={styles.container}>
        <Image source={require('../assets/Images/logo.png')} />
        <Text style={styles.disriptionText}>Please enter your e-mail address</Text>
        <Text style={styles.disriptionText}>and create password</Text>

        <TextInput
          style={styles.input}
          placeholder="Full name"
          value={fullName}
          onChangeText={setFullName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            secureTextEntry={!passwordVisible}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
            style={styles.eyeIcon}
          >
            <Image
              source={
                passwordVisible
                  ? require('../assets/Images/eyeIcon.png')
                  : require('../assets/Images/eyeOffIcon.png')
              }
              style={{ width: 24, height: 24, tintColor: 'gray' }}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter confirm password"
            secureTextEntry={!confirmPasswordVisible}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity
            onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
            style={styles.eyeIcon}
          >
            <Image
              source={
                confirmPasswordVisible
                  ? require('../assets/Images/eyeIcon.png')
                  : require('../assets/Images/eyeOffIcon.png')
              }
              style={{ width: 24, height: 24, tintColor: 'gray' }}
            />
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Age"
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
        />

        <TouchableOpacity style={styles.signUpButton} onPress={validateAndSignUp}>
          <Text style={styles.loginText}>Sign up</Text>
        </TouchableOpacity>

        <View style={styles.horizontalContainer}>
          <Text style={{ color: 'gray' }}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ color: 'blue' }}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>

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
  input: {
    backgroundColor: '#dcdcdc40',
    height: 50,
    borderRadius: 25,
    fontSize: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginLeft: 20,
    marginRight: 20,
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
  signUpButton: {
    backgroundColor: 'black',
    padding: 12,
    borderRadius: 10,
    width: 200,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    bottom: -50,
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
    bottom: 150
  }
});

export default SignUpScreen;
