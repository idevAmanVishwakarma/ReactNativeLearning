import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UserDetailScreen = ({route}) => {
  // const { name, email, age, gender } = route.params;
  const { id, userId, title, body } = route.params

  return (
    <View style={styles.card}>
      {/* <Text style={styles.name}>Name: {name}</Text>
      <Text>Email: {email}</Text>
      <Text>Age: {age}</Text>
      <Text>Gender: {gender}</Text> */}
            <Text style={styles.name}>Id: {id}</Text>
      <Text>User id: {userId}</Text>
      <Text>Title: {title}</Text>
      <Text>Body: {body}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 20,
    padding: 20,
    backgroundColor: 'white',
    elevation: 3,
    borderRadius: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export default UserDetailScreen;
