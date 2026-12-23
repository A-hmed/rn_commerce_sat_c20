import {Image, Pressable, StyleSheet, TextInput, View} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RootStackParams} from "@/src/navigation/RootNavigation.tsx";
import {appColors} from "@/src/core/AppColors.ts";


export default function SearchAndCartRow() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();

    return (
        <View style={styles.outerRow}>
            <View style={styles.searchContainer}>
                <Image source={require('@assets/ic_search.png')}/>
                <TextInput style={styles.textInput} placeholder={"What do you search for?"}
                           placeholderTextColor={appColors.primary}/>
            </View>
            <Pressable onPress={() => navigation.navigate("Cart")} hitSlop={8}
                       accessibilityRole="button" accessibilityLabel="Cart">
                <Image source={require('@assets/ic_cart.png')}/>
            </Pressable>
        </View>
    );
}
const styles = StyleSheet.create({
    outerRow: {
        flexDirection: 'row',
        marginHorizontal: 16,
        alignItems: 'center',
        marginTop: 16,
        gap: 16,
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        borderColor: appColors.primary,
        borderWidth: 1,
        borderRadius: 24,
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    textInput: {
        color: appColors.primary,
    },

});