// import React, { useState, useRef } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { OTPInput } from "react-native-otp-component";

// const VerifyOTPScreen = () => {

//   const navigation = useNavigation();

//   const [codes, setCodes] = useState < string[] | undefined > (Array(6).fill(""));
// const refs = Array.from({ length: 6 }, () => useRef<TextInput>(null!));


//   const [errorMessages, setErrorMessages] = useState < string[] > ();
//   const onChangeCode = (text: string, index: number) => {
//     if (text.length > 1) {
//       setErrorMessages(undefined);
//       const newCodes = text.split("");
//       setCodes(newCodes);
//       refs[5]!.current?.focus();
//       return;
//     }
//     setErrorMessages(undefined);
//     const newCodes = [...codes!];
//     newCodes[index] = text;
//     setCodes(newCodes);
//     if (text !== "" && index < 5) {
//       refs[index + 1]!.current?.focus();
//     }
//   };

//   const otpConfig = {
//     borderColor: "#fff",
//     backgroundColor: "#fff",
//     textColor: "#000",
//     errorColor: "#dc2626",
//     focusColor: "#22c55e"
//   }

//   const tappedVerifyButton = async () => {
//   const fullCode = codes?.join('');
//   if (!fullCode || fullCode.length < 6) {
//     Alert.alert('Error', 'Please enter the complete 6-digit code');
//     return;
//   }

//   console.log('OTP Entered:', fullCode);


//     // navigation.navigate('Home')
//   }

//   return (
//     <View style={styles.container}>

//       <OTPInput
//         codes={codes!}
//         errorMessages={errorMessages}
//         onChangeCode={onChangeCode}
//         refs={refs}
//         config={otpConfig}
//       />

//       <TouchableOpacity style={styles.submitButton} onPress={tappedVerifyButton}>
//         <Text style={styles.loginText}>Submit</Text>
//       </TouchableOpacity>

//     </View>
//   );
// };

// // function CustomButton({ icon }) {
// //   return (
// //     <View>
// //       <Image style={styles.button} source={icon} />
// //     </View>
// //   );
// // }

// export default VerifyOTPScreen;

import { View, Text, TouchableOpacity } from "react-native";
import { TextInput, StyleSheet, Image, Alert } from "react-native";
import { useRef, useState } from "react";
import { OTPInput } from "react-native-otp-component";

const VerifyOTPScreen = () => {
  const [codes, setCodes] = useState<string[] | undefined>(Array(6).fill(""));
  const refs = Array.from({ length: 6 }, () => useRef<TextInput>(null!));

  const [errorMessages, setErrorMessages] = useState<string[]>();

  const VerifyButtonTapped = async () => {
    const fullCode = codes?.join('');
    if (!fullCode || fullCode.length < 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit code');
      return;
    }
    const onChangeCode = (text: string, index: number) => {
      if (text.length > 1) {
        setErrorMessages(undefined);
        const newCodes = text.split("");
        setCodes(newCodes);
        refs[5]!.current?.focus();
        return;
      }
      setErrorMessages(undefined);
      const newCodes = [...codes!];
      newCodes[index] = text;
      setCodes(newCodes);
      if (text !== "" && index < 5) {
        refs[index + 1]!.current?.focus();
      }
    };

    const otpConfig = {
      borderColor: "#fff",
      backgroundColor: "#fff",
      textColor: "#000",
      errorColor: "#dc2626",
      focusColor: "#22c55e"
    }

    return (
      <View style={styles.container}>
        <Image source={require('../assets/Images/logo.png')} />
        <Text style={styles.disriptionText}>Enter the 6 digit verification code</Text>
        <OTPInput
          codes={codes!}
          errorMessages={errorMessages}
          onChangeCode={onChangeCode}
          refs={refs}
          config={otpConfig}
        />
        <TouchableOpacity style={styles.submitButton} onPress={VerifyButtonTapped}>
          <Text style={styles.loginText}>Submit</Text>
        </TouchableOpacity>
      </View>
    );
  }
}
export default VerifyOTPScreen;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 50,
      alignItems: 'center',
      backgroundColor: 'red',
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
      // borderRadius: 25,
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