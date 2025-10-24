import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { updateAccount } from "../redux/action";
const AccountDetails = () => {
  const state = useSelector((state) => state.accountInfo);
  const dispatch = useDispatch();
  const [userName, setUserName] = useState(state.userName);
  const [password, setPassword] = useState(state.password);
  const [cPassword, setCpassword] = useState(state.cPassword);
  const [error, setErrors] = useState("");
  const router = useRouter();
  function handleUserName(e) {
    setUserName(e.target.value);
  }
  function handlePasssowrd(e) {
    setPassword(e.target.value);
  }
  function handleCPassword(e) {
    setCpassword(e.target.value);
  }
  function handleSubmit() {
    if (!userName.trim() || !password.trim() || !cPassword.trim()) {
      setErrors("Invalid inputs");
      return;
    }
    if (password !== cPassword) {
      setErrors("Password is not matching");
      return;
    }
    dispatch(updateAccount({ userName, password, cPassword }));
    router.push("/Details");
  }
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 13,
        marginTop: -100,
      }}
    >
      <ScrollView
        contentContainerStyle={{
          flex: 1,
          justifyContent: "center",
          padding: 13,
          marginTop: -100,
        }}
      >
        <Text style={[style.text, { textAlign: "center" }]}>
          Address Details
        </Text>
        <Text style={{ color: "red", textAlign: "center" }}>
          {error != "" && error}
        </Text>
        <View>
          <Text style={style.text}>User Name:</Text>
          <TextInput
            placeholder="Enter the User Name"
            onChangeText={setUserName}
            style={style.input}
            value={userName}
          />
        </View>
        <View>
          <Text style={style.text}>Password:</Text>
          <TextInput
            style={style.input}
            value={password}
            placeholder="Enter the Password"
            onChangeText={setPassword}
          />
        </View>
        <View>
          <Text style={style.text}>Confirm Password:</Text>
          <TextInput
            value={cPassword}
            style={style.input}
            placeholder="Enter the Confirm Password"
            onChangeText={setCpassword}
          />
        </View>
        <View>
          <Button onPress={handleSubmit} title="Submit"></Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AccountDetails;
const style = StyleSheet.create({
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#68aeb8ff",
    borderRadius: 12,
    padding: 10,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
