import React, { useState, useRef } from 'react';
import { View, TextInput, TouchableOpacity,Image, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

const VerifyOTPScreen = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']); // For a 6-digit OTP
  const inputRefs = useRef([]); // To manage focus for each digit input

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus to next input
    if (text && index < otp.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = ({ nativeEvent: { key } }, index) => {
    // Handle backspace to clear previous input and move focus
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const verifyOtp = async () => {
    const fullOtp = otp.join('');
    // Example: Send fullOtp to your backend for verification
    console.log('Verifying OTP:', fullOtp);
    // Add your API call logic here
    // e.g., try { const response = await api.post('/verify-otp', { otp: fullOtp }); ... }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Image source={require('../assets/Images/logo.png')} />
      <Text >Enter the 6 digit verification code</Text>
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpInput}
            keyboardType="numeric"
            maxLength={1}
            onChangeText={(text) => handleOtpChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            value={digit}
            ref={(el) => (inputRefs.current[index] = el)}
          />
        ))}
      </View>
            <TouchableOpacity style={styles.verifyButton} onPress={verifyOtp}>
              <Text style={styles.loginText}>Submit</Text>
            </TouchableOpacity>
      
      <Text style={styles.resendText}>Didn't receive OTP? Resend</Text>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
  },
  image: {

  },
    disriptionText: {
    fontSize: 15,
    textAlign: 'center',
    color: 'lightgray'
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 30,
    marginTop: 20
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    width: 40,
    height: 40,
    textAlign: 'center',
    fontSize: 20,
  },
  resendText: {
    marginTop: 20,
    color: 'blue',
  },
    loginText: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold'
  },

    verifyButton: {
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
});

export default VerifyOTPScreen;