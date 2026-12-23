import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import {appColors} from "@/src/core/AppColors.ts";
import {Product} from "@/src/api/model/ProductsResponse.ts";
import {useAppDispatch, useAppSelector} from "@/src/store/hooks.ts";
import {addToCartThunk, selectCartProductCount, updateCartCountThunk} from "@/src/features/cart/slice/CartSlice.ts";
import QuantityControl from "@/src/features/common/components/QuantityControl.tsx";

export function ProductItem({product}: { product: Product }) {
    return (<View style={styles.productContainer}>

        <Image source={{uri: product.imageCover}} style={styles.image}/>
        <Image source={require("@assets/ic_wishlist.png")} style={{
            position: 'absolute',
            backgroundColor: appColors.white,
            right: 8,
            top: 8,
            tintColor: appColors.primary,
            borderRadius: 8,
            width: 16,
            height: 16,
            padding: 6,
        }}/>
        <View style={{padding: 12}}>
            <Text style={{...appTextStyles.blueNormal14}}>{product.title} </Text>
            <View style={styles.row}>
                <Text style={appTextStyles.blueNormal14}>EGP {product.priceAfterDiscount ?? product.price} </Text>
                {product.priceAfterDiscount &&
                    <Text style={appTextStyles.blueNormal11LineThrough}> {product.price} </Text>}
            </View>

            <View style={styles.row}>
                <Text>
                    Review ({product.ratingsAverage})
                </Text>
                <Image source={require("@assets/ic_star.png")}/>
                <View style={{flex: 1}}></View>
            </View>
            <AddToCartButton product={product}/>
        </View>
    </View>)
}

function AddToCartButton({product}: { product: Product }) {
    const count = useAppSelector(state => selectCartProductCount(state, product.id))
    const isLoading = useAppSelector(state => state.cart.updatingIds[product.id])
    const dispatch = useAppDispatch()

    if (count === 0) {
        if (isLoading) {
            return <ActivityIndicator/>
        }
        return (<Pressable onPress={() => {
            dispatch(addToCartThunk(product))
        }}>
            <Image source={require("@assets/ic_plus_circle.png")}/>
        </Pressable>);
    } else {
        return <QuantityControl
            loading={isLoading}
            count={count}
            onIncrease={() => {
                dispatch(updateCartCountThunk({productId: product.id, count: `${count + 1}`}))
            }} onDecrease={() => {
            dispatch(updateCartCountThunk({productId: product.id, count: `${count - 1}`}))
        }}/>
    }
}

const styles = StyleSheet.create({
    sectionContainer: {
        margin: 16,
    },
    titleRowContainer: {
        flexDirection: "row", justifyContent: "space-between"
    },
    productContainer: {margin: 6, borderRadius: 16, borderColor: '#0041824D', borderWidth: 2, width: 200},
    image: {height: 128, width: 190, borderTopRightRadius: 16, borderTopLeftRadius: 16},
    row: {flexDirection: 'row', alignItems: 'center'}

})