import { StatusBar } from "expo-status-bar";
import { Button, Image, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>I'm Arul Murugan</Text>
      <Text>Full Stack Developer.... Right</Text>
      <View style={styles.button}>
        <Button title="Click Me"></Button>
      </View>
      <View>
        <Image
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqEwF4-k0YPkpAVM56meGQKzX8_LTLGjgc6g&s",
          }}
          style={{ width: 200 }}
        ></Image>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    margin: 20,
  },
  button: {
    padding: 10,
    margin: 30,
    borderWidth: 3,
    borderColor: "red",
  },
});
