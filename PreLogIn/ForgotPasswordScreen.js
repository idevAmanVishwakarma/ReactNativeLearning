import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import UserStorage from '../UserData/UserStorage';

const ForgotPasswordScreen = () => {

  const navigation = useNavigation();

  const [email, setEmail] = useState('');

  const submitButtonTapped = async () => {
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (email.trim() === '') {
      Alert.alert('Email', 'Email field cannot be empty');
      return;
    }

    if (!emailRegex.test(email)) {
      Alert.alert('Email', 'Please enter a valid email address');
      return;
    }

       const users = await UserStorage.getUsers()

    const user = users.some((user) => user.email === email)
    if (!user) {
      Alert.alert('Log in', 'Credential is invalid')
      return
    }

    navigation.navigate('VerifyOTP')
  }

  return (
    <View style={styles.container}>
      <Image source={require('../assets/Images/logo.png')} />
      <Text style={styles.disriptionText}>Forgot your password and continue</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}

      />

      <TouchableOpacity style={styles.submitButton} onPress={submitButtonTapped}>
        <Text style={styles.loginText}>Submit</Text>
      </TouchableOpacity>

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

  submitButton: {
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

});

export default ForgotPasswordScreen;
