import {FlatList, Image, StyleSheet, Text, View} from "react-native";
import {useEffect, useState} from "react";
import {getCategories} from "../../../../../api/HomeApis.ts";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";
import {Category} from "@/src/api/model/CategoriesResponse.ts";


import {CategoriesShimmer} from "@/src/features/commerce/screens/main_tabs/tabs/home/components/HomeShimmers.tsx";

export default function CategoriesSection() {
    let categoryPairs: Category[][] = []
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCategories().then((loadedCategories) => {
            setCategories(loadedCategories)
        }).finally(() => {
            setLoading(false)
        })
    }, [])
    for (let i = 0; i < categories.length; i += 2) {
        categoryPairs.push(categories.slice(i, i + 2))
    }

    return (
        <View style={styles.sectionContainer}>
            <View style={styles.titleRowContainer}>
                <Text style={appTextStyles.blueMedium16}>Categories</Text>
                <Text style={appTextStyles.blueNormalUnderLine12}>View ALL</Text>
            </View>
            {loading ? <CategoriesShimmer/> : <FlatList data={categoryPairs}
                                                        showsHorizontalScrollIndicator={false}
                                                        keyExtractor={(item, index) => index.toString()}
                                                        renderItem={({item}) => <View>
                                                            <CategoryItem image={item[0].image} name={item[0].name}/>
                                                            {item[1] && <CategoryItem image={item[1].image}
                                                                                      name={item[1].name}/>}
                                                        </View>}
                                                        horizontal={true}/>}
        </View>
    );
}

function CategoryItem({image, name}: Category) {
    return (<View style={styles.imageContainer}>
        <Image source={{uri: image}} style={styles.image}/>
        <Text style={appTextStyles.blueNormal14}> {name} </Text>
    </View>)
}

const styles = StyleSheet.create({
    sectionContainer: {
        margin: 16,
    },
    titleRowContainer: {
        flexDirection: "row", justifyContent: "space-between"
    },
    imageContainer: {alignItems: "center", margin: 6},
    image: {height: 100, width: 100, borderRadius: 50}

})