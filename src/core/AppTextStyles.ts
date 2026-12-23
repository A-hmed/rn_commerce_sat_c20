import {appColors} from "./AppColors.ts";
import {StyleSheet} from "react-native";

export const appTextStyles = StyleSheet.create({
    blueMedium16: {
        fontSize: 16,
        color: appColors.primary,
        fontWeight: 'medium'
    },
    blueMedium18: {fontSize: 18, color: appColors.darkBlue, fontWeight: '500'},
    blueNormalUnderLine12: {
        fontSize: 12,
        color: appColors.darkBlue,
        fontWeight: 'normal',
        textDecorationLine: 'underline',
    },
    blueNormal14: {fontSize: 14, color: appColors.darkBlue},
    blueNormal11LineThrough: {fontSize: 11, color: appColors.darkBlue, textDecorationLine: 'line-through'},
    blueSemiBold20: {fontSize: 20, color: appColors.primary, fontWeight: 'bold'},
    whiteMedium18: {fontSize: 18, color: appColors.white},
    redNormal12: {fontSize: 12, color: appColors.red},
    whiteSemiBold24: {fontSize: 24, color: appColors.white, fontWeight: 'semibold'},
    whiteLight16: {fontSize: 16, color: appColors.white, fontWeight: 'light'},
})