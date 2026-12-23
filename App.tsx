/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {StatusBar, useColorScheme} from 'react-native';
import {
    SafeAreaProvider,

} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from "react-native-gesture-handler";
import RootNavigation from "./src/navigation/RootNavigation.tsx";
import Toast from "react-native-toast-message";
import {Provider} from "react-redux";
import {appStore} from "@/src/store/AppStore.ts";

function App() {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <Provider store={appStore}>
            <GestureHandlerRootView>
                <SafeAreaProvider>
                    <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'}/>
                    <AppContent/>
                </SafeAreaProvider>
            </GestureHandlerRootView>
        </Provider>
    );
}

function AppContent() {
    return (
        <>
            <RootNavigation/>
            <Toast/>
        </>
    );
}

export default App;

//Column - Row - Stack - Container -> View
//Text -> Text
//Button -> Button
//InkWell - GestureDetector-> Pressable - TouchableOpacity
//ListView.Builder() -> FlatList
//TextField -> TextInput
//SingleChildScrollView -> ScrollView
//SafeArea -> SafeAreaView
//Icon