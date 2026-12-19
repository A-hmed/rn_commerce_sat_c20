import {ActivityIndicator, Button, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {useState} from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import AppTextField from "@/src/components/AppTextField.tsx";
import {appColors} from "@/src/core/AppColors.ts";
import {validateEmail, validatePassword} from "@/src/core/validators.ts";
import Toast from "react-native-toast-message";
import {login} from "@/src/features/auth/api/AuthApis.ts";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RootStackParams} from "@/src/navigation/RootNavigation.tsx";
import axios from "axios";
import {CustomApiError} from "@/src/features/common/model/CustomApiError.ts";


type LoginErrors = { email?: string, password?: string }

///React hooks useState, useEffect, useRef, useContext, useMemo, useCallBack, useReducer
export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [formErrors, setFormErrors] = useState<LoginErrors | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();

    const validateForm = (): boolean => {
        let isValid = true
        let emailError = validateEmail(email)
        if (emailError) {
            isValid = false

        } else {
            setFormErrors({...formErrors, email: undefined})
        }
        let passwordError = validatePassword(password)
        if (passwordError) {
            // setPasswordError(passwordError)
            isValid = false

        } else {
            setFormErrors({...formErrors, password: undefined})
        }
        setFormErrors({email: emailError ?? undefined, password: passwordError ?? undefined})
        return isValid
    }
    const onLoginPress = () => {

        if (!validateForm()) return
        setLoading(true)
        login(email, password).then((_) => {
            navigation.navigate("Main")
        }).catch(error => {
            let message = "Something went wrong please try again"
            if (axios.isAxiosError<CustomApiError>(error)) {
                let body = error.response?.data
                message = body?.message ?? "Something went wrong please try again"
            }
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: message,
                position: 'bottom'
            });
        }).finally(() => {
            setLoading(false);
        })
    }

    return (
        <SafeAreaView style={styles.screenContainer}>
            <View style={{gap: 12}}>
                <Image style={styles.logo} source={require('@assets/img_route_large.png')}/>
                <View style={{height: '15%'}}/>
                <Text style={appTextStyles.whiteSemiBold24}>
                    Welcome Back To Route
                </Text>
                <Text style={appTextStyles.whiteLight16}>
                    Please sign in with your mail
                </Text>
                <AppTextField value={email}
                              onChangeText={setEmail}
                              label={"Email"}
                              error={formErrors?.email}
                              placeholder={"Enter your email"}/>
                <AppTextField value={password}
                              onChangeText={setPassword}
                              secureTextEntry={true}
                              label={"Password"}
                              error={formErrors?.password}
                              isPassword={true}
                              placeholder={"Enter your password"}/>
                <Text style={[appTextStyles.whiteMedium18, {alignSelf: 'flex-end'}]}>Forgot password?</Text>
                <View style={{height: 12}}/>
                <Pressable onPress={onLoginPress} style={{
                    backgroundColor: appColors.white,
                    paddingVertical: 16,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 16
                }}>
                    {loading ? <ActivityIndicator/> : <Text style={appTextStyles.blueSemiBold20}>Login</Text>}
                </Pressable>
                <Text style={[appTextStyles.whiteLight16, {alignSelf: 'center'}]}>
                    Don’t have an account? Create Account
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: appColors.primary,
        padding: 16
    },
    logo: {
        alignSelf: 'center',
    }
})