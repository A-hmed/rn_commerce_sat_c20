import {appColors} from "./AppColors.ts";
import {StyleSheet} from "react-native";

export const appTextStyles = StyleSheet.create({
    blueMedium16: {
        fontSize: 16,
        color: appColors.primary,
        fontWeight: 'medium'
    },
    blueNormalUnderLine12: {
        fontSize: 12,
        color: appColors.darkBlue,
        fontWeight: 'normal',
        textDecorationLine: 'underline',
    },
    blueNormal14: {fontSize: 14, color: appColors.darkBlue},
    blueNormal11LineThrough: {fontSize: 11, color: appColors.darkBlue, textDecorationLine: 'line-through'},
})