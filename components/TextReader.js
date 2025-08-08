import { useState } from "react";
import { Text, View, StyleSheet, Button, Image, Alert } from "react-native";
import { useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import TextRecognition from "react-native-text-recognition";

const TextReader = () => {
  const [scannedText, setScannedText] = useState(null);
  const [scannedImage, setScannedImage] = useState(null);

  const [permission, requestPermission] = useCameraPermissions();

  const handleTextRead = async () => {
    // Optionally, request both types of permissions
    await ImagePicker.requestCameraPermissionsAsync();

    try {
      const imagePicked = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!imagePicked.canceled) {
        console.log("hiiiiiiii")
        const uri = imagePicked.assets[0].uri;
        setScannedImage(uri);

        let myHeaders = new Headers();
        myHeaders.append(
          "apikey",
          "FEmvQr5uj99ZUvk3essuYb6P5lLLBS20"
        );
        myHeaders.append("Content-Type", "multipart/form-data");

        let raw = imagePicked.assets[0];
        let requestOptions = {
          method: "POST",
          redirect: "follow",
          headers: myHeaders,
          body: raw,
        };

        // Send a POST request to the OCR API
        fetch("https://api.apilayer.com/image_to_text/upload", requestOptions)
          .then((response) => response.json())
          .then((result) => {
            // Set the extracted text in state
            setExtractedText(result["all_text"]);
          })
          .catch((error) => console.log("error", error));


       
      }
    } catch (e) {
      Alert.alert("Camera error", e.message);
    }
  };

  if (!permission) {
    return <Text>Requesting camera permission...</Text>;
  }
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>No access to camera</Text>
        <Button title="Grant Permission" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Button title="Scan Document" onPress={handleTextRead} />
      {scannedImage && (
        <Image
          source={{ uri: scannedImage }}
          style={{ width: 250, height: 200, marginTop: 15, borderRadius: 10 }}
        />
      )}
      {scannedText && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Scanned Data:</Text>
          {scannedText.length === 0 ? (
            <Text>No text found.</Text>
          ) : (
            scannedText.map((line, idx) => <Text key={idx}>{line}</Text>)
          )}
        </View>
      )}
    </View>
  );
};

export default TextReader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    alignItems: "center",
    gap: 30,
  },
  camera: {
    width: "90%",
    height: "70%",
  },
  resultBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#eee",
    borderRadius: 10,
    alignItems: "center",
  },
  resultText: {
    fontWeight: "bold",
    marginBottom: 5,
  },
});
