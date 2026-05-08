import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@consultx/token';
const USER_KEY = '@consultx/user';

export const saveSession = async ({ token, user }) => {
  if (!token || !user) {
    throw new Error('Invalid session payload');
  }

  await AsyncStorage.multiSet([
    [TOKEN_KEY, token],
    [USER_KEY, JSON.stringify(user)]
  ]);
};

export const getToken = async () => {
  return AsyncStorage.getItem(TOKEN_KEY);
};

export const getStoredUser = async () => {
  try {
    const raw = await AsyncStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    await clearSession();
    return null;
  }
};

export const clearSession = async () => {
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
};
