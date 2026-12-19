import {FlatList, Image, StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import {mockProducts, Product} from "@/src/api/model/ProductsResponse.ts";
import {appColors} from "@/src/core/AppColors.ts";
import {Category} from "@/src/api/model/CategoriesResponse.ts";
import {useEffect, useState} from "react";
import {getCategories, getProducts} from "@/src/features/commerce/api/HomeApis.ts";



export default function ProductsSection() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true)
        getProducts().then((loadedProducts) => {
            setProducts(loadedProducts)
        }).finally(() => {
            setLoading(false)
        })
    }, [])
    return (
        <View style={styles.sectionContainer}>
            <View style={styles.titleRowContainer}>
                <Text style={appTextStyles.blueMedium16}>Products</Text>
                <Text style={appTextStyles.blueNormalUnderLine12}>View ALL</Text>
            </View>
            <FlatList data={products}
                      showsHorizontalScrollIndicator={false}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({item}) => <ProductItem product={item}/>}
                      horizontal={true}/>
        </View>
    );
}

function ProductItem({product}: { product: Product }) {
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
                <Image source={require("@assets/ic_plus_circle.png")}/>

            </View>
        </View>
    </View>)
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