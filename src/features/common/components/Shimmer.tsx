import {useEffect, useState} from "react";
import {StyleProp, StyleSheet, View, ViewStyle} from "react-native";
import Animated, {
    cancelAnimation,
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

/** Grey placeholder block with a light band sweeping across it. Size and shape it with `style`. */
export default function Shimmer({style}: { style?: StyleProp<ViewStyle> }) {
    const [width, setWidth] = useState(0);
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.value = withRepeat(withTiming(1, {duration: 1200, easing: Easing.linear}), -1);
        return () => cancelAnimation(progress);
    }, [progress]);

    const bandStyle = useAnimatedStyle(() => ({
        transform: [{translateX: (progress.value * 2 - 1) * width}],
    }));

    return (
        <View style={[styles.base, style]} onLayout={event => setWidth(event.nativeEvent.layout.width)}>
            {width > 0 && <Animated.View style={[styles.band, bandStyle]}/>}
        </View>
    );
}

const styles = StyleSheet.create({
    base: {backgroundColor: '#E6EBF2', overflow: 'hidden'},
    band: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        experimental_backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 100%)',
    },
});
