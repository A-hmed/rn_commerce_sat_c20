import {StyleSheet, View} from "react-native";
import Shimmer from "@/src/features/common/components/Shimmer.tsx";

const columns = [0, 1, 2, 3];

/** Two-row grid matching the categories list. */
export function CategoriesShimmer() {
    return (
        <View style={styles.row} accessibilityLabel="Loading categories">
            {columns.map(column => (
                <View key={column}>
                    {[0, 1].map(item => (
                        <View key={item} style={styles.category}>
                            <Shimmer style={styles.circle}/>
                            <Shimmer style={styles.categoryName}/>
                        </View>
                    ))}
                </View>
            ))}
        </View>
    );
}

export function ProductsShimmer() {
    return (
        <View style={styles.row} accessibilityLabel="Loading products">
            {columns.map(column => (
                <View key={column} style={styles.product}>
                    <Shimmer style={styles.productImage}/>
                    <View style={styles.productDetails}>
                        <Shimmer style={styles.line}/>
                        <Shimmer style={styles.shortLine}/>
                        <Shimmer style={styles.shortLine}/>
                        <Shimmer style={styles.button}/>
                    </View>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {flexDirection: 'row', overflow: 'hidden'},
    category: {alignItems: 'center', margin: 6},
    circle: {width: 100, height: 100, borderRadius: 50},
    categoryName: {width: 72, height: 14, borderRadius: 6, marginTop: 4},
    product: {margin: 6, width: 200, borderRadius: 16, borderWidth: 2, borderColor: '#0041824D'},
    productImage: {height: 128, borderTopLeftRadius: 14, borderTopRightRadius: 14},
    productDetails: {padding: 12, gap: 8},
    line: {height: 14, borderRadius: 6},
    shortLine: {width: '60%', height: 14, borderRadius: 6},
    button: {width: 32, height: 32, borderRadius: 16},
});
