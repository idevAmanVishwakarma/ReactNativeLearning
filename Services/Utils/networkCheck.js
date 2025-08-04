import NetInfo from '@react-native-community/netinfo'

const isOnline = async () => {
  // for example using NetInfo
  const state = await NetInfo.fetch();
  return state.isConnected;
};

export default isOnline;

