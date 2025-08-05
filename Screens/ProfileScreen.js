import React, { useState, useEffect } from "react";
import { SectionList, Text, View, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import UserStorage from '../UserData/UserStorage';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';


function ProfileScreen() {
  const [users, setUsers] = useState([]);

  const navigation = useNavigation();

  const loadUserData = async () => {
    const data = await UserStorage.getUsers()
    setUsers(data)
  }

  useEffect(() => {
    loadUserData()
  }, [])

  const data = [
    {
      title: '',
      data: [
        { label: 'Edit Profile' },
        { label: 'Add Pin' },
      ],
    },
    {
      title: '',
      data: [
        { label: 'Settings' },
        { label: 'Invite a friend' },
      ],
    },
    {
      title: '',
      data: [
        { label: 'Logout', danger: true },
        { label: 'Delete Account', danger: true },
      ],
    },
  ];

  const profileCell = ({ item, index, section }) => {
    const isFirst = index === 0;
    const isLast = index === section.data.length - 1;

    const logout = async () => {
      try {
        await AsyncStorage.removeItem('isLogin')
        navigation.replace("Login")
        console.log('User logged out')
      } catch (error) {
        console.error('clearUsers Error:', error)
      }
    }

    const deleteAccount = async () => {
      try {
        await AsyncStorage.removeItem('isLogin')
        await UserStorage.clearUsers()
        navigation.replace("Login")
        console.log('Account deleted')
      } catch (error) {
        console.error('clearUsers Error:', error)
      }
    }

    return (
      <View style={[
        styles.groupItem,
        isFirst && styles.groupTop,
        isLast && styles.groupBottom,
        styles.shadow,
      ]}>
        <TouchableOpacity
          onPress={() => {
            if (item.label === 'Logout') {
              Alert.alert(
                'Logout',
                'Are you sure you want to logout?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Logout', style: 'destructive', onPress: logout }
                ]
              );
            } else if (item.label === 'Delete Account') {
              Alert.alert(
                'Delete Account',
                'This action is irreversible. Are you sure?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: deleteAccount }
                ]
              );
            } else if (item.screen) {
              navigation.navigate(item.screen);
            }
          }}
          style={styles.row}
        >
          <Text style={[styles.name, { color: item.danger ? 'red' : 'black' }]}>{item.label}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const profileImageCell = () => {
    return (
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/men/44.jpg' }}
          style={styles.profileImage}
        />
        <Text>{users[0]?.email ?? 'No Email'}</Text>

      </View>
    );
  }

  const renderSectionHeader = () => <View style={styles.sectionSpacing} />;

  return (
    <SectionList
      sections={data}
      keyExtractor={(item, index) => item.label + index}
      ListHeaderComponent={profileImageCell}
      renderItem={profileCell}
      contentContainerStyle={styles.listContainer}
      renderSectionHeader={renderSectionHeader}
      stickySectionHeadersEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    elevation: 3,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '500',
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: 'gray',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
    gap: 20
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  groupItem: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderColor: '#eee',
    padding: 16,
  },
  groupTop: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  groupBottom: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderBottomWidth: 0,
  },
  shadow: {
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionSpacing: {
    height: 12,
  },
});

export default ProfileScreen;
