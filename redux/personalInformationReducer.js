import AsyncStorage from "@react-native-async-storage/async-storage";
import { accountInfo, addressInfo, personInfo } from "./types";
async function getdata() {
  const data = await AsyncStorage.getItem("data");
  if (data) {
    return JSON.parse(data);
  }
  return null;
}
const data = getdata();
console.log("localStorage data", data);
const personInfoData = data
  ? data.personInfo
  : { name: "", email: "", phone: "" };
const addressInfoData = data
  ? data.addressInfo
  : { street: "", city: "", country: "" };
const accountInfoData = data
  ? data.accountInfo
  : { userName: "", password: "", cPassword: "" };
const initialState = {
  personInfo: { ...personInfoData },
  addressInfo: { ...addressInfoData },
  accountInfo: { ...accountInfoData },
};
export const personReducer = (state = initialState, action) => {
  switch (action.type) {
    case personInfo:
      return {
        ...state,
        personInfo: { ...action.payload },
      };
    case addressInfo:
      return {
        ...state,
        addressInfo: { ...action.payload },
      };
    case accountInfo:
      return {
        ...state,
        accountInfo: { ...action.payload },
      };
    default:
      return state;
  }
};
export default personReducer;
