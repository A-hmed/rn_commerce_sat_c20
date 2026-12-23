import {Image, ImageSourcePropType, View} from "react-native";
import HomeTab from "./tabs/home/HomeTab.tsx";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {appColors} from "@/src/core/AppColors.ts";
import {useEffect} from "react";
import {useDispatch} from "react-redux";
import {useAppDispatch} from "@/src/store/hooks.ts";
import {getCartThunk} from "@/src/features/cart/slice/CartSlice.ts";

function TabIcon({focused, source}: { focused: boolean, source: ImageSourcePropType }) {
    return (<View style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: focused ? appColors.white : appColors.primary
    }}>
        <Image source={source} style={{tintColor: focused ? appColors.primary : appColors.white}}/>
    </View>);
}

export default function MainTabsScreen() {
    const Tab = createBottomTabNavigator();
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(getCartThunk())
    });

    return (<Tab.Navigator initialRouteName="Home" screenOptions={{
        headerShown: false,
        tabBarLabelVisibilityMode: 'unlabeled',
        tabBarStyle: {
            backgroundColor: appColors.primary,
            height: 80,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            paddingTop: 8,
        }
    }}>
        <Tab.Screen name={"Home"} component={HomeTab} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={require("@assets/ic_home.png")}/>
        }}/>
        <Tab.Screen name={"Categories"} component={HomeTab} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={require("@assets/ic_categories.png")}/>
        }}/>
        <Tab.Screen name={"WishList"} component={HomeTab} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={require("@assets/ic_wishlist.png")}/>
        }}/>
        <Tab.Screen name={"Profile"} component={HomeTab} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={require("@assets/ic_profile.png")}/>
        }}/>
    </Tab.Navigator>)
}