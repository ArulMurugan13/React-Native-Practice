import React, { useState } from "react";
import { Text, View, StyleSheet, Button, Image } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

const QrScanner = () => {
  const [showCamera, setShowCamera] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [scanned, setScanned] = useState(false);

  //requestCameraPermissionsAsync + getCameraPermissionsAsync
  const [permission, requestPermission] = useCameraPermissions();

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

  const handleBarCodeScanned = ({ data }) => {
    try {
      //parse - json String to json obj
      const parsed = JSON.parse(data);
      setScannedData(parsed);
    } catch {
      setScannedData({ raw: data });
    }
    setShowCamera(false);
    setScanned(true);
  };

  return (
    <View style={styles.container}>
      {showCamera ? (
        <CameraView
          style={styles.camera}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        />
      ) : (
        <>
          <Button
            title="Scan QR Code"
            onPress={() => {
              setShowCamera(true);
              setScanned(false);
            }}
          />
          {scannedData && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>Scanned Data:</Text>
              {scannedData.raw && <Text>Data: {scannedData.raw}</Text>}
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default QrScanner;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    alignItems: "center",
    gap:30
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
