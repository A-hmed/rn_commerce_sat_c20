import {useDispatch, useSelector} from "react-redux";
import {AppDispatch, RootState} from "@/src/store/AppStore.ts";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
///Dipatch
export const useAppSelector = useSelector.withTypes<RootState>()
///Read state