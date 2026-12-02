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
import HomeTab from "./src/screens/main_tabs/tabs/home/HomeTab.tsx";
import {GestureHandlerRootView} from "react-native-gesture-handler";

function App() {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <GestureHandlerRootView>
            <SafeAreaProvider>
                <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'}/>
                <AppContent/>
            </SafeAreaProvider>
        </GestureHandlerRootView>

    );
}

function AppContent() {
    return (<HomeTab/>);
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