import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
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
import { updateAddress } from "../redux/action";
const AddressDetails = () => {
  const state = useSelector((state) => state.addressInfo);
  const dispatch = useDispatch();
  const [street, setStreet] = useState(state.street);
  const [city, setCity] = useState(state.city);
  const [country, setCountry] = useState(state.country);
  const [error, setErrors] = useState("");
  const router = useRouter();
  function handleStreet(e) {
    setStreet(e.target.value);
  }
  function handleCity(e) {
    setCity(e.target.value);
  }
  function handleCountry(e) {
    setCountry(e.target.value);
  }
  function handleNext(e) {
    if (!street.trim() || !city.trim() || !country.trim()) {
      setErrors("Invalid inputs");
      return;
    }
    dispatch(updateAddress({ street, city, country }));

    router.push("/AccountDetails");
  }
  useEffect(() => {
    console.log("name", state.name);
  }, []);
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
          <Text style={style.text}>Street:</Text>
          <TextInput
            placeholder="Enter the Street"
            onChangeText={setStreet}
            style={style.input}
            value={street}
          />
        </View>
        <View>
          <Text style={style.text}>City:</Text>
          <TextInput
            style={style.input}
            value={city}
            placeholder="Enter the City"
            onChangeText={setCity}
          />
        </View>
        <View>
          <Text style={style.text}>Country:</Text>
          <TextInput
            value={country}
            style={style.input}
            placeholder="Enter the country"
            onChangeText={setCountry}
          />
        </View>
        <View>
          <Button onPress={handleNext} title="Next"></Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddressDetails;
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
