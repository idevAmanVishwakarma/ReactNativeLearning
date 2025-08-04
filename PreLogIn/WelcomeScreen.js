import React from 'react';
import { View, Text, TouchableOpacity, Image, StatusBar, StyleSheet, useColorScheme } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <Image source={require('./assets/Images/logo.png')} /> */}
<Image source={require('../assets/Images/logo.png')} />

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('Onboarding')}
      >
        <Text style={styles.startText}>Start</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  startButton: {
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    height: 50,
    width: 200,
    position: 'absolute',
    bottom: 100,
       // iOS shadow
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,

  // Android shadow
  elevation: 10,

  },
  startText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  }

});

export default WelcomeScreen;
