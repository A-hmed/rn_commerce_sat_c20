import {Pressable, StyleSheet, Text, TextInput, TextInputProps, View} from "react-native";
import {appTextStyles} from "../core/AppTextStyles.ts";
import {appColors} from "../core/AppColors.ts";
import {useState} from "react";

type AppTextFieldProps = TextInputProps & { label: string, error?: string, isPassword?: boolean }

export default function AppTextField({label, error, isPassword, ...inputProps}: AppTextFieldProps) {
    const [isHidden, setIsHidden] = useState(true)
    return (
        <View>
            <Text style={appTextStyles.whiteMedium18}>{label}</Text>
            <View>
                <TextInput {...inputProps} secureTextEntry={isPassword ? isHidden: false} style={[styles.textInput, error ? styles.errorInput : null]}/>
                {isPassword && <Pressable style={{
                    position: "absolute",
                    top: 30,
                    bottom: 30,
                    right: 0
                }} onPress={() => setIsHidden(!isHidden)}>
                    <Text> {isHidden ? 'Show' : 'Hide'} </Text>
                </Pressable>}
            </View>

            {error && <Text style={appTextStyles.redNormal12}>{error}</Text>}
        </View>

    );
}

const styles = StyleSheet.create({
    textInput: {
        backgroundColor: '#fff', borderRadius: 16,
        marginTop: 12,
        height: 60,
        marginBottom: 6
    },
    errorInput: {
        borderColor: appColors.red, borderWidth: 1
    }
})