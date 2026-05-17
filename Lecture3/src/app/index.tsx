
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";

export default function Layout() {
  const [name, setName] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ff8ac6" />

      {/* Center content */}
      <View style={styles.content}>
        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <Image
            source={require("../../assets/images/pfp.jpg")}
            style={styles.avatar}
          />
        </View>

        {/* Name Input */}
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor="#cc8aa6"
          autoCapitalize="none"
        />

        {/* Greeting */}
        <Text style={styles.greeting}>Hello, {name}!</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffd4ec",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
    paddingHorizontal: 40,
  },
  avatarWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: "hidden",
    backgroundColor: "#ffb3d8",
  },
  avatar: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  input: {
    width: "100%",
    maxWidth: 240,
    height: 42,
    borderWidth: 1,
    borderColor: "#ff9ccf",
    borderRadius: 6,
    backgroundColor: "#fff0f8",
    paddingHorizontal: 12,
    fontSize: 15,
    color: "#4a1f3c",
    fontFamily: "System",
  },
  greeting: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#4a1f3c",
    letterSpacing: 0.2,
  },
});