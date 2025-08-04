import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@users';

const UserStorage = {
  // Add user
  addUser: async (user) => {
    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY)
      const users = existing ? JSON.parse(existing) : []

      if (users.length >= 10) throw new Error('User limit reached')

      const newUser = { ...user, id: Date.now() }
      users.push(newUser)
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(users))
      return newUser
    } catch (error) {
      console.error('addUser Error:', error)
      throw error
    }
  },

  // Get all users
  getUsers: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error('getUsers Error:', error)
      return []
    }
  },

  // Delete user by ID
  deleteUser: async (id) => {
    try {
      const users = await UserStorage.getUsers()
      const filtered = users.filter((u) => u.id !== id)
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
      return true
    } catch (error) {
      console.error('deleteUser Error:', error)
      return false
    }
  },

  // Clear all users
  clearUsers: async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('clearUsers Error:', error)
    }
  }
};

export default UserStorage
