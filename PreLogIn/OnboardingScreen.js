import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const flatListRef = useRef(null);

  const slides = [
    {
      key: '1',
      title: 'Welcome to MyApp',
      description: 'This is the best app for everything you need!',
      image: require('../assets/Images/Onboarding/Onboarding_1.png'),
    },
    {
      key: '2',
      title: 'Track your progress',
      description: 'We help you stay on track with your goals.',
      image: require('../assets/Images/Onboarding/Onboarding_2.png'),
    },
    {
      key: '3',
      title: 'Get Started Now',
      description: 'Let\'s begin this amazing journey together!',
      image: require('../assets/Images/Onboarding/Onboarding_3.png'),
    },
  ]

  const handleScroll = (event) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slideIndex);
  };

  const getStartTapped = async () => {

    try {
      await AsyncStorage.setItem('completeOnboarding', 'true');
    } catch (error) {
      console.log('Error setting onboarding flag', error);
    }

    // navigation.replace('Login');
    navigation.navigate('Login')
  };
  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {slides.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            currentSlide === index && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        horizontal
        pagingEnabled
        data={slides}
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />

      {renderDots()}

      <TouchableOpacity
        style={[
          styles.button,
          currentSlide === slides.length - 1 ? styles.buttonEnabled : styles.buttonDisabled,
        ]}
        disabled={currentSlide !== slides.length - 1}
        onPress={getStartTapped}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', backgroundColor: 'white' },
  slide: { width, alignItems: 'center', justifyContent: 'center', padding: 20 },
  image: { width: 300, height: 300, resizeMode: 'contain' },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 20 },
  description: { fontSize: 16, color: '#888', marginTop: 10, textAlign: 'center' },

  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 120,

  },
  dot: {
    height: 10,
    width: 10,
    backgroundColor: '#ccc',
    marginHorizontal: 6,
    borderRadius: 5,
  },
  activeDot: {
    backgroundColor: 'black',
    width: 12,
    height: 12,
    borderRadius: 6
  },

  button: {
    padding: 15,
    borderRadius: 25,
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: '70%',
    alignItems: 'center',
    height: 50,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    // Android shadow
    elevation: 10,
  },
  buttonEnabled: {
    backgroundColor: 'black',
  },
  buttonDisabled: {
    backgroundColor: 'lightgray',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
