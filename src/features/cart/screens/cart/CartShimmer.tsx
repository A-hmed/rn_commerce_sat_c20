import {StyleSheet, View} from "react-native";
import Shimmer from "@/src/features/common/components/Shimmer.tsx";

export default function CartShimmer() {
    return (
        <View accessibilityLabel="Loading cart">
            {[0, 1, 2, 3].map(index => (
                <View key={index} style={styles.card}>
                    <Shimmer style={styles.image}/>
                    <View style={styles.details}>
                        <Shimmer style={styles.title}/>
                        <View style={styles.row}>
                            <Shimmer style={styles.price}/>
                            <Shimmer style={styles.quantity}/>
                        </View>
                    </View>
                </View>
            ))}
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
    image: {width: 120, height: 114, borderRadius: 16},
    details: {flex: 1, padding: 8, justifyContent: 'space-between'},
    row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
    title: {width: '75%', height: 18, borderRadius: 6},
    price: {width: 80, height: 18, borderRadius: 6},
    quantity: {width: 108, height: 36, borderRadius: 18},
});
