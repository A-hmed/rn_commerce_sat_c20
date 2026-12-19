import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from "react";
import {createStaticNavigation} from "@react-navigation/native";
import LoginScreen from "../features/auth/screens/login/LoginScreen.tsx";
import MainTabsScreen from "../features/commerce/screens/main_tabs/MainTabsScreen.tsx";

export type RootStackParams = {
    Login: undefined;
    Main: undefined
}
export default function RootNavigation() {
    const Stack = createNativeStackNavigator<RootStackParams>({
        initialRouteName: 'Login',
        screenOptions: {
            headerShown: false
        },
        screens: {
            Login: {
                screen: LoginScreen,
            },
            Main: {
                screen: MainTabsScreen,
            },
        },
    });
    const Navigation = createStaticNavigation(Stack);

    return (<Navigation/>);
    // return (
    // );
}