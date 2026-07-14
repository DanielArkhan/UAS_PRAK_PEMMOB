import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'KAMPUSMARKET_USERS';
const LOGIN_KEY = 'KAMPUSMARKET_LOGIN';

export async function registerUser({ name, email, password }) {
  const usersJSON = await AsyncStorage.getItem(USERS_KEY);

  const users = usersJSON ? JSON.parse(usersJSON) : [];

  const alreadyExist = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );

  if (alreadyExist) {
    throw new Error('Email sudah terdaftar');
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
  };

  users.push(newUser);

  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

  return newUser;
}

export async function loginUser({ email, password }) {
  const usersJSON = await AsyncStorage.getItem(USERS_KEY);

  const users = usersJSON ? JSON.parse(usersJSON) : [];

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password
  );

  if (!user) {
    throw new Error('Email atau password salah');
  }

  await AsyncStorage.setItem(LOGIN_KEY, JSON.stringify(user));

  return user;
}

export async function getLoggedInUser() {
  const json = await AsyncStorage.getItem(LOGIN_KEY);

  if (!json) return null;

  return JSON.parse(json);
}

export async function logoutUser() {
  await AsyncStorage.removeItem(LOGIN_KEY);
}
