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

import { useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { updatePerson } from "../redux/action";

const PersonDetails = () => {
  const state = useSelector((state) => state.personInfo);
  const dispatch = useDispatch();
  const [name, setName] = useState(state.name);
  const [email, setEmail] = useState(state.email);
  const [phone, setPhone] = useState(state.phone);
  const [error, setErrors] = useState("");
  const router = useRouter();
  function handleName(e) {
    setName(e.target.value);
  }
  function handleMail(e) {
    setEmail(e.target.value);
  }
  function handlePhone(e) {
    setPhone(e.target.value);
  }
  function handleNext() {
    if (!email.trim() || !name.trim() || !phone.trim()) {
      setErrors("Invalid inputs");
      console.log("Inside");
      return;
    }
    dispatch(updatePerson({ name, email, phone }));
    router.push("/AddressDetails");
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
          Personal Details
        </Text>
        <Text style={{ color: "red", textAlign: "center" }}>
          {error != "" && error}
        </Text>
        <View>
          <Text style={style.text}>Name:</Text>
          <TextInput
            placeholder="Enter the Name"
            onChangeText={setName}
            style={style.input}
            value={name}
          />
        </View>
        <View>
          <Text style={style.text}>Email:</Text>
          <TextInput
            style={style.input}
            value={email}
            placeholder="Enter the email"
            onChangeText={setEmail}
          />
        </View>
        <View>
          <Text style={style.text}>Phone:</Text>
          <TextInput
            value={phone}
            style={style.input}
            placeholder="Enter the phone number"
            onChangeText={setPhone}
          />
        </View>
        <View>
          <Button onPress={handleNext} title="Next"></Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PersonDetails;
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
