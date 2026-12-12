import {Animated, Image, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import SearchAndCartRow from "./components/SearchAndCartRowTab.tsx";
import AdsCarosuelSection from "./components/AdsCarosuelSection.tsx";
import CategoriesSection from "./components/CategoriesSection.tsx";
import ProductsSection from "./components/ProductsSection.tsx";
import ScrollView = Animated.ScrollView;


export default function HomeTab() {
    return (
        <SafeAreaView>
            <ScrollView>
                <View>
                    <Image style={{marginStart: 16}} source={require('../../../../assets/ic_route_small.png')}/>
                    <SearchAndCartRow/>
                    <View style={{height: 16}}/>
                    <AdsCarosuelSection/>
                    <CategoriesSection/>
                    <ProductsSection/>
                </View>
            </ScrollView>

        </SafeAreaView>
    )
}