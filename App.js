import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, Image, StyleSheet, Text, View, TextInput } from "react-native";
import AddGoal from "./components/AddGoal";
import GoalList from "./components/GoalList";
import CameraAccess from "./components/CameraAccess";
import QrScanner from "./components/QrScanner";
import TextReader from "./components/TextReader";

export default function App() {
  const [goalList, setGoalList] = useState([]);

  const handleAddGoalsList = (goal) => {
    if (!goal) {
      return;
    }
    setGoalList((oldList) => [...oldList, goal]);
  };
  const handleDeleteGoals = () => {
    setGoalList([]);
  };

  return (
    <View style={styles.container}>
      {/* <View style={styles.heading}>
        <Text style={styles.headingText}>Daily Goals</Text>
      </View>
      <AddGoal addGoalToList={handleAddGoalsList} /> */}
      {/* <View style={styles.heading}>
        <Text style={styles.headingText}>Goals List</Text>
        <GoalList goalList={goalList} handleDeleteGoals={handleDeleteGoals} />
      </View> */}
      {/* <View><CameraAccess/></View> */}
      {/* <QrScanner/> */}
      <TextReader />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderWidth: 2,
    flex: 1,
    margin: 10,
    marginTop: 50,
    borderRadius: 20,
  },

  heading: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    gap: 20,
  },
  headingText: {
    fontSize: 20,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});
