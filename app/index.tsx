import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
      }}>
      <Text style={{ fontSize: 18, color: "green", fontStyle: "italic" }}>Hello, World!</Text>
      <Text> 
          I’m the one Phil is coming to help break my brother out of prison.
      </Text>
      <Image source={require('./image/prison.jpg')} style={{ width: 1000, height: 1500 }} />
      <Link href="/contact" style={myStyle.title}>Contact</Link>
      <Link href="/education" style={myStyle.header}>Education</Link>
      <Text style={myStyle.ced}>Copyright 2026 By Metis</Text>
    </View>
  );
}

const myStyle = StyleSheet.create({
  title: {
    color: "green",
    fontSize: 18,
    textAlign: "center",
  },

  header: {
    color: "blue",
    fontSize: 24,
    textAlign: "center",
  },

  ced: {
    color: "pink",
    fontSize: 12,
    textAlign: "center",
  },
})