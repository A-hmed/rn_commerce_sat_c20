import {Image, Pressable, StyleSheet, Text, View} from "react-native";
import Toast from "react-native-toast-message";
import {appColors} from "@/src/core/AppColors.ts";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import {CartEntry} from "@/src/features/cart/model/CartResponse.ts";
import {removeFromCartThunk, updateCartCountThunk} from "@/src/features/cart/slice/CartSlice.ts";
import QuantityControl from "@/src/features/common/components/QuantityControl.tsx";
import {useAppDispatch, useAppSelector} from "@/src/store/hooks.ts";

export default function CartItemCard({entry}: { entry: CartEntry }) {
    const {product, count, price} = entry;
    const isUpdating = useAppSelector(state => state.cart.updatingIds[product.id]);
    const dispatch = useAppDispatch();

    const showError = () => {
        Toast.show({type: 'error', text1: 'Error', text2: "Could not update your cart", position: 'bottom'});
    };
    const remove = () => {
        dispatch(removeFromCartThunk(product)).unwrap().catch(showError);
    };
    const updateCount = (newCount: number) => {
        dispatch(updateCartCountThunk({productId: product.id, count: `${newCount}`})).unwrap().catch(showError);
    };

    return (
        <View style={styles.card}>
            <Image source={{uri: product.imageCover}} style={styles.image}/>
            <View style={styles.details}>
                <View style={styles.row}>
                    <Text style={[appTextStyles.blueMedium18, styles.title]} numberOfLines={2}>{product.title}</Text>
                    <Pressable onPress={remove} disabled={isUpdating} hitSlop={8}
                               accessibilityRole="button" accessibilityLabel="Remove item">
                        <Image source={require('@assets/ic_trash.png')} style={styles.trashIcon}/>
                    </Pressable>
                </View>
                <View style={styles.row}>
                    <Text style={appTextStyles.blueMedium18}>EGP {price.toLocaleString('en-US')}</Text>
                    <QuantityControl
                        loading={isUpdating}
                        count={count}
                        onIncrease={() => updateCount(count + 1)}
                        onDecrease={() => count > 1 ? updateCount(count - 1) : remove()}/>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#0041824D',
        borderRadius: 16,
    },
    image: {
        width: 120,
        height: 114,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#0041824D',
    },
    details: {
        flex: 1,
        padding: 8,
        justifyContent: 'space-between',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    title: {flex: 1},
    trashIcon: {tintColor: appColors.darkBlue},
});
