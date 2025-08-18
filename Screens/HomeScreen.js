import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FlatList } from '@stream-io/flat-list-mvcp';

import get from '../Services/Methods/get';
import endpoints from '../Services/Constants/endpoints';
import isOnline from '../Services/Utils/networkCheck';

const HomeScreen = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [scrollOffset, setScrollOffset] = useState(0);
  const flatListRef = useRef();
  const navigation = useNavigation();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (pageNumber = 1, isRefresh = false) => {
    try {
      if (!(await isOnline())) {
        Alert.alert('No Internet', 'Please check your connection.');
        return;
      }

      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      const response = await get(endpoints.posts, pageNumber);
      const data = response.data ?? response;

      if (isRefresh) {
        setPosts(data);
      } else {
        setPosts(prev => [...prev, ...data]);
      }

      if (data.length < 10) setHasMore(false);
      else setHasMore(true);
    } catch (error) {
      Alert.alert("Error", error.message || "Failed to fetch posts.");
      console.error(error);
    } finally {
      setRefreshing(false);
      setLoading(false);
      setIsFetchingMore(false);
    }
  };

  const onRefresh = () => {
    setPage(1);
    fetchData(1, true);
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
            setIsFetchingMore(true)

      fetchData(nextPage);
    }
  };

  const navigateUserDetailScreen = (id, userId, title, body) => {
    navigation.navigate('UserDetail', {
      id,
      userId,
      title,
      body
    });
  };

  const UserCardItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigateUserDetailScreen(item.id, item.userId, item.title, item.body)}>
      <View style={styles.card}>
        <Text style={styles.name}>{item.title}</Text>
        <Text numberOfLines={3}>{item.body}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading && posts.length === 0) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="gray" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <FlatList
          ref={flatListRef}
          onScroll={e => setScrollOffset(e.nativeEvent.contentOffset.y)}
          onContentSizeChange={() => {
            flatListRef.current?.scrollToOffset({ offset: scrollOffset, animated: false });
          }}
          data={posts}
          renderItem={UserCardItem}
          keyExtractor={item => item.id.toString()}
          onEndReached={loadMore}
          onEndReachedThreshold={0.1}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListFooterComponent={
            isFetchingMore ? (
              <View style={{ padding: 16 }}>
                <ActivityIndicator size="small" color="gray" />
              </View>
            ) : null
          }
          initialNumToRender={10}
          removeClippedSubviews={true}
          windowSize={21}
          contentInsetAdjustmentBehavior="automatic"
        />
      </View>
    </SafeAreaProvider>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 10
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
    marginHorizontal: 20,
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
    gap: 10,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});




// --------------------Local storage List---------------------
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