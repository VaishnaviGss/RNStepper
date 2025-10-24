import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1e1e1e",
      }}
    >
      <Text
        style={{
          fontSize: 25,
          color: "white",
          fontWeight: "bold",
          elevation: 3,
        }}
        className="header"
      >
        Multi-Step Registration Form
      </Text>
      <Pressable
        onPress={() => router.replace("/PersonDetails")}
        style={{
          marginTop: 12,
          backgroundColor: "gold",
          padding: 12,
          borderRadius: 10,
        }}
      >
        <Text
          style={{
            fontSize: 25,
            color: "white",
            fontWeight: "bold",
            elevation: 3,
          }}
        >
          Click to start{" "}
        </Text>
      </Pressable>
    </View>
  );
}
