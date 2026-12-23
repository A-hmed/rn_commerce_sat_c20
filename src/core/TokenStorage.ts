import AsyncStorage from '@react-native-async-storage/async-storage';

export const tokenStorage = {
    save: (token: string) => AsyncStorage.setItem("token", token),
    get: () =>
        AsyncStorage.getItem("token")

}