import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useEffect, useState} from "react";
import {NavigationContainer} from "@react-navigation/native";
import {ActivityIndicator, StyleSheet, View} from "react-native";
import LoginScreen from "@/src/features/auth/screens/login/LoginScreen.tsx";
import MainTabsScreen from "@/src/features/commerce/screens/main_tabs/MainTabsScreen.tsx";
import CartScreen from "@/src/features/cart/screens/cart/CartScreen.tsx";
import {tokenStorage} from "@/src/core/TokenStorage.ts";
import {appColors} from "@/src/core/AppColors.ts";

export type RootStackParams = {
    Login: undefined;
    Main: undefined;
    Cart: undefined
}

const Stack = createNativeStackNavigator<RootStackParams>();

export default function RootNavigation() {
    // null until the saved token has been read, so no screen is drawn too early.
    const [initialRoute, setInitialRoute] = useState<keyof RootStackParams | null>(null);

    useEffect(() => {
        tokenStorage.get()
            .then(token => setInitialRoute(token ? 'Main' : 'Login'))
            .catch(() => setInitialRoute('Login'));
    }, [])

    if (!initialRoute) {
        ///todo: show splash screen
        return (
            <View style={styles.loading}>
                <ActivityIndicator color={appColors.primary}/>
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName={initialRoute} screenOptions={{headerShown: false}}>
                <Stack.Screen name="Login" component={LoginScreen}/>
                <Stack.Screen name="Main" component={MainTabsScreen}/>
                <Stack.Screen name="Cart" component={CartScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    loading: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: appColors.white},
});
