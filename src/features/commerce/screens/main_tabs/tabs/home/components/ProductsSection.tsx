import {FlatList, StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import {Product} from "@/src/api/model/ProductsResponse.ts";
import {useEffect, useState} from "react";
import {getProducts} from "@/src/features/commerce/api/HomeApis.ts";
import {ProductItem} from "@/src/features/common/components/ProductCard.tsx";


import {ProductsShimmer} from "@/src/features/commerce/screens/main_tabs/tabs/home/components/HomeShimmers.tsx";

export default function ProductsSection() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
            {loading ? <ProductsShimmer/> : <FlatList data={products}
                                                        showsHorizontalScrollIndicator={false}
                                                        keyExtractor={(item, index) => index.toString()}
                                                        renderItem={({item}) => <ProductItem product={item}/>}
                                                        horizontal={true}/>}
        </View>
    );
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