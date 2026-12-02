import {Image, useWindowDimensions, View} from "react-native";
import {Carousel} from "react-native-reanimated-carousel";

const data = [require('../../../../../assets/ads_image.png'),
    require('../../../../../assets/ads_image.png'),
    require('../../../../../assets/ads_image.png')];

export default function AdsCarosuelSection() {
    const {width} = useWindowDimensions();
    return (
        <View>
            <Carousel
                style={{width, height: 200}}
                data={data}
                renderItem={({item}) => (
                    <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
                        <Image source={item}/>
                    </View>
                )}
            />
        </View>
    );
}