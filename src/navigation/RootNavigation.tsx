import {createNativeStackNavigator, createNativeStackScreen} from '@react-navigation/native-stack';
import React from "react";
import LoginScreen from "../screens/login/LoginScreen.tsx";
import MainTabsScreen from "../screens/main_tabs/MainTabsScreen.tsx";
import {createStaticNavigation} from "@react-navigation/native";

export type RootStackParams = {
    Login: undefined;
    Main: undefined
}
export default function RootNavigation() {
    const Stack = createNativeStackNavigator<RootStackParams>({
        initialRouteName: 'Main',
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