import {useState} from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import {appColors} from "@/src/core/AppColors.ts";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import {validatePhone, validateRequired} from "@/src/core/validators.ts";
import {ShippingAddress} from "@/src/features/cart/model/ShippingAddress.ts";
import {placeOrderThunk} from "@/src/features/cart/slice/CartSlice.ts";
import {useAppDispatch} from "@/src/store/hooks.ts";

type AddressBottomSheetProps = {
    visible: boolean;
    onClose: () => void;
    onOrderPlaced: () => void;
}

type AddressErrors = { [K in keyof ShippingAddress]?: string }

const emptyAddress: ShippingAddress = {details: '', phone: '', city: ''};

export default function AddressBottomSheet({visible, onClose, onOrderPlaced}: AddressBottomSheetProps) {
    const [address, setAddress] = useState<ShippingAddress>(emptyAddress);
    const [errors, setErrors] = useState<AddressErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const insets = useSafeAreaInsets();
    const dispatch = useAppDispatch();

    const setField = (field: keyof ShippingAddress) => (value: string) => {
        setAddress(current => ({...current, [field]: value}));
        setErrors(current => ({...current, [field]: undefined}));
    };

    const close = () => {
        if (!submitting) onClose();
    };

    const submit = () => {
        console.log("submit", submitting);
        const newErrors: AddressErrors = {
            details: validateRequired(address.details, "Address details") ?? undefined,
            phone: validatePhone(address.phone) ?? undefined,
            city: validateRequired(address.city, "City") ?? undefined,
        };
        setErrors(newErrors);
        if (Object.values(newErrors).some(Boolean)) return;

        setSubmitting(true);
        dispatch(placeOrderThunk({
            details: address.details.trim(),
            phone: address.phone.trim(),
            city: address.city.trim(),
        }))
            .unwrap()
            .then(() => {
                setAddress(emptyAddress);
                onOrderPlaced();
            })
            .catch((message: string) => {
                Toast.show({type: 'error', text1: 'Error', text2: message, position: 'bottom'});
            })
            .finally(() => setSubmitting(false));
    };

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={close}>
            {/*<KeyboardAvoidingView style={styles.container}*/}
            {/*                      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>*/}
                <Pressable style={styles.backdrop} onPress={close} accessibilityLabel="Close"/>
                <View style={[styles.sheet, {paddingBottom: insets.bottom + 16}]}>
                    <View style={styles.handle}/>
                    <Text style={appTextStyles.blueSemiBold20}>Shipping address</Text>
                    <Field label="Address details" placeholder="Street, building, apartment"
                           value={address.details} onChangeText={setField('details')} error={errors.details}/>
                    <Field label="Phone" placeholder="01XXXXXXXXX" keyboardType="phone-pad" maxLength={11}
                           value={address.phone} onChangeText={setField('phone')} error={errors.phone}/>
                    <Field label="City" placeholder="Cairo"
                           value={address.city} onChangeText={setField('city')} error={errors.city}/>
                    <Pressable style={styles.button} onPress={submit} disabled={submitting}
                               accessibilityRole="button">
                        {submitting
                            ? <ActivityIndicator color={appColors.white}/>
                            : <Text style={appTextStyles.whiteMedium18}>Place Order</Text>}
                    </Pressable>
                </View>
            {/*</KeyboardAvoidingView>*/}
            {/* The root Toast is hidden behind a Modal, so the sheet needs its own. */}
            <Toast/>
        </Modal>
    );
}

function Field({label, error, ...inputProps}: TextInputProps & { label: string, error?: string }) {
    return (
        <View>
            <Text style={appTextStyles.blueMedium16}>{label}</Text>
            <TextInput {...inputProps}
                       accessibilityLabel={label}
                       placeholderTextColor={appColors.primaryWithOpacity60}
                       style={[styles.input, error ? styles.inputError : null]}/>
            {error && <Text style={appTextStyles.redNormal12}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, justifyContent: 'flex-end'},
    backdrop: {flex: 1, backgroundColor: '#00000066'},
    sheet: {
        backgroundColor: appColors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -24,
        padding: 16,
        gap: 12,
    },
    handle: {
        alignSelf: 'center',
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#0041824D',
    },
    input: {
        marginTop: 6,
        borderWidth: 1,
        borderColor: '#0041824D',
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 48,
        color: appColors.darkBlue,
    },
    inputError: {borderColor: appColors.red},
    button: {
        backgroundColor: appColors.primary,
        borderRadius: 16,
        height: 52,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
