import {Button} from "react-native";
import {useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
    const navigation = useNavigation();

    return (<Button title={"Go to home"} onPress={() => {
        navigation.navigate('Main')
    }}/>);
}