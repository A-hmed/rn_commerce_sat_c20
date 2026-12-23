import {ActivityIndicator, Pressable, StyleSheet, Text, View} from "react-native";
import {appColors} from "@/src/core/AppColors.ts";
import {appTextStyles} from "@/src/core/AppTextStyles.ts";

type QuantityControlProps = {
    count: number;
    onIncrease: () => void;
    onDecrease: () => void;
    loading?: boolean
}
export default function QuantityControl({count, onIncrease, onDecrease, loading = false}: QuantityControlProps
) {
    return (<View style={styles.row}>
        <Pressable style={styles.circle} onPress={onDecrease} disabled={loading} hitSlop={10}
                   accessibilityRole="button" accessibilityLabel="Decrease quantity">
            <View style={styles.horizontalBar}/>
        </Pressable>

        <View style={styles.value}>
            {loading
                ? <ActivityIndicator size="small" color={appColors.white}/>
                : <Text style={appTextStyles.whiteMedium18}>{count}</Text>}
        </View>

        <Pressable style={styles.circle} onPress={onIncrease} disabled={loading} hitSlop={10}
                   accessibilityRole="button" accessibilityLabel="Increase quantity">
            <View style={styles.horizontalBar}/>
            <View style={styles.verticalBar}/>
        </Pressable>
    </View>);
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        height: 40,
        paddingHorizontal: 12,
        gap: 8,
        borderRadius: 20,
        backgroundColor: appColors.primary,
    },
    circle: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 1.5,
        borderColor: appColors.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    horizontalBar: {
        position: 'absolute',
        width: 10,
        height: 1.5,
        backgroundColor: appColors.white,
    },
    verticalBar: {
        position: 'absolute',
        width: 1.5,
        height: 10,
        backgroundColor: appColors.white,
    },
    value: {
        minWidth: 28,
        alignItems: 'center',
    },
})
