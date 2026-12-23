import {useEffect, useState} from "react";
import {FlatList, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {SafeAreaView} from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import {appColors} from "@/src/core/AppColors.ts";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import AddressBottomSheet from "@/src/features/cart/screens/cart/AddressBottomSheet.tsx";
import CartItemCard from "@/src/features/cart/screens/cart/CartItemCard.tsx";
import CartShimmer from "@/src/features/cart/screens/cart/CartShimmer.tsx";
import {getCartThunk} from "@/src/features/cart/slice/CartSlice.ts";
import {useAppDispatch, useAppSelector} from "@/src/store/hooks.ts";

export default function CartScreen() {
    const navigation = useNavigation();
    const dispatch = useAppDispatch();
    const {products, totalCartPrice} = useAppSelector(state => state.cart.response.data);
    const loading = useAppSelector(state => state.cart.loading);
    const error = useAppSelector(state => state.cart.error);
    const isUpdating = useAppSelector(state => Object.keys(state.cart.updatingIds).length > 0);
    const [sheetVisible, setSheetVisible] = useState(false);

    useEffect(() => {
        dispatch(getCartThunk());
    }, [dispatch]);

    const onOrderPlaced = () => {
        setSheetVisible(false);
        navigation.goBack();
        Toast.show({type: 'success', text1: 'Order placed', position: 'bottom'});
    };

    const renderEmpty = () => {
        if (loading) return <CartShimmer/>;
        if (error) {
            return (
                <View style={styles.message}>
                    <Text style={appTextStyles.blueNormal14}>Could not load your cart</Text>
                    <Pressable onPress={() => dispatch(getCartThunk())} accessibilityRole="button">
                        <Text style={appTextStyles.blueMedium16}>Try again</Text>
                    </Pressable>
                </View>
            );
        }
        return <Text style={[appTextStyles.blueNormal14, styles.message]}>Your cart is empty</Text>;
    };

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <View style={styles.headerSide}>
                    <Pressable onPress={() => navigation.goBack()} hitSlop={8}
                               accessibilityRole="button" accessibilityLabel="Back">
                        <Image source={require('@assets/ic_back.png')} style={styles.icon}/>
                    </Pressable>
                </View>
                <Text style={appTextStyles.blueSemiBold20}>Cart</Text>
                <View style={[styles.headerSide, styles.headerEnd]}>
                    <Image source={require('@assets/ic_search.png')} style={styles.icon}/>
                    <Image source={require('@assets/ic_cart.png')} style={styles.icon}/>
                </View>
            </View>

            <FlatList data={products}
                      keyExtractor={item => item._id}
                      renderItem={({item}) => <CartItemCard entry={item}/>}
                      ListEmptyComponent={renderEmpty}/>

            {products.length > 0 &&
                <View style={styles.footer}>
                    <View>
                        <Text style={styles.totalLabel}>Total price</Text>
                        <Text style={appTextStyles.blueMedium18}>EGP {totalCartPrice.toLocaleString('en-US')}</Text>
                    </View>
                    <Pressable style={[styles.checkout, isUpdating && styles.disabled]}
                               disabled={isUpdating}
                               onPress={() => setSheetVisible(true)}
                               accessibilityRole="button">
                        <Text style={appTextStyles.whiteMedium18}>Check Out</Text>
                        <Text style={appTextStyles.whiteMedium18}>→</Text>
                    </Pressable>
                </View>}

            <AddressBottomSheet visible={sheetVisible}
                                onClose={() => setSheetVisible(false)}
                                onOrderPlaced={onOrderPlaced}/>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: appColors.white},
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    headerSide: {flex: 1, flexDirection: 'row', gap: 24},
    headerEnd: {justifyContent: 'flex-end'},
    icon: {tintColor: appColors.primary},
    message: {alignSelf: 'center', alignItems: 'center', gap: 12},
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 32,
        padding: 16,
    },
    totalLabel: {fontSize: 18, color: appColors.primaryWithOpacity60},
    checkout: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 24,
        backgroundColor: appColors.primary,
        borderRadius: 20,
        paddingVertical: 12,
    },
    disabled: {opacity: 0.6},
});
