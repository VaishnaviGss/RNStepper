import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
const Details = () => {
  const state = useSelector((state) => state);
  async function saveData() {
    const data = {
      personInfo: state.personInfo,
      addressInfo: state.addressInfo,
      accountInfo: state.accountInfo,
    };
    await AsyncStorage.setItem("data", JSON.stringify(data));
  }
  useEffect(() => {
    saveData();
  }, []);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
      }}
    >
      <Text style={style.header}>Details of the User</Text>
      <Text style={style.detail}>Name : {state.personInfo.name}</Text>
      <Text style={style.detail}>Mail : {state.personInfo.email}</Text>
      <Text style={style.detail}>Phone : {state.personInfo.phone}</Text>
      <Text style={style.detail}>User Name : {state.accountInfo.userName}</Text>
      <Text style={style.detail}>Password : {state.accountInfo.password}</Text>
      <Text style={style.detail}>
        Confirm password : {state.accountInfo.cPassword}
      </Text>
      <Text style={style.detail}>Street : {state.addressInfo.street}</Text>
      <Text style={style.detail}>City : {state.addressInfo.city}</Text>
      <Text style={style.detail}>Country : {state.addressInfo.country}</Text>
    </SafeAreaView>
  );
};

export default Details;
const style = StyleSheet.create({
  header: {
    fontSize: 30,
    fontWeight: "bold",
  },
  detail: {
    alignItems: "start",
    fontSize: 15,
    fontWeight: "bold",
  },
});
