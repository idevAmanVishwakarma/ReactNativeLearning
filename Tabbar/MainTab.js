import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../Screens/HomeScreen';
import ProfileScreen from '../Screens/ProfileScreen';
import ReduxScreen from '../Screens/ReduxScreen';
import { Image } from 'react-native';

import homeIcon from "../assets/Images/Tabbar/house_icon.png";
import homeFillIcon from "../assets/Images/Tabbar/house_fill_icon.png";
import personIcon from "../assets/Images/Tabbar/person_icon.png";
import personFillIcon from "../assets/Images/Tabbar/person_fill_icon.png";
import bookIcon from "../assets/Images/Tabbar/book.png";
import bookFillIcon from "../assets/Images/Tabbar/book.fill.png";

const Tab = createBottomTabNavigator();

const MainTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: { backgroundColor: 'white' },
        headerShown: true,
        headerLargeTitle: true,
        headerStyle: { backgroundColor: 'white' },
        headerTintColor: 'black',
        headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
        tabBarIcon: ({ focused }) => {
          let icon;
          if (route.name === 'Home') {
            icon = focused ? homeFillIcon : homeIcon;
          } else if (route.name === 'Redux') {
            icon = focused ? bookFillIcon : bookIcon; 
          } else if (route.name === 'Profile') {
            icon = focused ? personFillIcon : personIcon;
          }
          return (
            <Image
              source={icon}
              style={{
                width: 24,
                height: 24,
                resizeMode: 'contain',
                tintColor: focused ? 'black' : 'lightgray',
              }}
            />
          );
        },
        tabBarActiveTintColor: 'black',
        tabBarInactiveTintColor: 'lightgray',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Redux" component={ReduxScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default MainTab;
