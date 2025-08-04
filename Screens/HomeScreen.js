// import React from 'react';
// import { useEffect, useState } from 'react';
// import { View, FlatList, Text, Dimensions, StyleSheet } from 'react-native';
// import UserStorage from '../UserData/UserStorage';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { TouchableOpacity } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// import get from '../Services/Methods/get';
// import endpoints from '../Services/Constants/endpoints';
// import isOnline from '../Services/Utils/networkCheck';


// const HomeScreen = () => {
//   const [users, setUsers] = useState([]);

//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const navigation = useNavigation();

//   const loadUsers = async () => {
//     const data = await UserStorage.getUsers()
//     setUsers(data)
//   };

//   useEffect(() => {
//     // loadUsers()

//     const fetchData = async () => {
//       if (!isOnline()) {
//         console.warn('No network connection.');
//         return;
//       }

//       try {
//         const data = await get(endpoints.posts);
//         setPosts(data);
//       } catch (error) {
//         console.error('Failed to fetch posts:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();

//   }, [])

//   const UserCardItem = ({ item }) => (
//     <TouchableOpacity onPress={() => navigation.navigate('UserDetail', { name: item.name, email: item.email, age: item.age, gender: item.gender })}>
//       <View style={styles.card}>
//         <Text style={styles.name}>{item.name}</Text>
//         <Text>Email: {item.email}</Text>
//         <Text>Age: {item.age}</Text>
//         <Text>Gender: {item.gender}</Text>
//       </View>
//     </TouchableOpacity>

//   );

//   return (
//     <SafeAreaProvider style={styles.container}>
//       <FlatList
//         data={posts}
//         renderItem={UserCardItem}
//         keyExtractor={(item) => item.id}
//         ListEmptyComponent={<Text style={styles.empty}>No users found.</Text>}
//         contentContainerStyle={styles.listContainer}
//       />
//     </SafeAreaProvider>
//   )

// }

// export default HomeScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   card: {
//     backgroundColor: 'white',
//     padding: 16,
//     borderRadius: 8,
//     elevation: 3,

//     shadowColor: 'black',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: '500',
//   },
//   empty: {
//     textAlign: 'center',
//     marginTop: 30,
//     color: 'gray',
//   },
//   listContainer: {
//     paddingTop: 10,
//     paddingBottom: 20,
//     gap: 10
//   },

// });


import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import get from '../Services/Methods/get';
import endpoints from '../Services/Constants/endpoints';
import isOnline from '../Services/Utils/networkCheck';
import UserDetailScreen from './UserDetailScreen';

const HomeScreen = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

    useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {

      console.log("Calling API…");
      const response = await get(endpoints.posts);
      const data = response.data ?? response;
      console.log("API Response:", data);
      setPosts(Array.isArray(data) ? data : []);
    } catch (error) {
      Alert.alert("Error", error.message || "Failed to fetch posts.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const navigateUserDetailScreen = (id, userId, title, body) => {
  navigation.navigate('UserDetail', {
    id,
    userId,
    title,
    body
  });  
}
  
  const UserCardItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigateUserDetailScreen(item.id, item.userId, item.title, item.body)}>
      <View style={styles.card}>
        <Text style={styles.name}>{item.title}</Text>
        <Text numberOfLines={3}>{item.body}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="gray" />
      </View>
    );
  } else {

    return (
      <SafeAreaProvider style={styles.container}>
        <FlatList
          data={posts}
          renderItem={UserCardItem}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={<Text style={styles.empty}>No posts found.</Text>}
          contentContainerStyle={styles.listContainer}
        />
      </SafeAreaProvider>
    );
  }

};

export default HomeScreen;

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
    marginBottom: 10,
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
    paddingTop: 10,
    paddingBottom: 20,
    gap: 10
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});

