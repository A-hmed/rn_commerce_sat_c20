import {Image, StyleSheet, TextInput, View} from "react-native";
import {appColors} from "@/src/core/AppColors.ts";


export default function SearchAndCartRow() {
    return (
        <View style={styles.outerRow}>
            <View style={styles.searchContainer}>
                <Image source={require('@assets/ic_search.png')}/>
                <TextInput style={styles.textInput} placeholder={"What do you search for?"}
                           placeholderTextColor={appColors.primary}/>
            </View>
            <Image source={require('@assets/ic_cart.png')}/>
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