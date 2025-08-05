import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, Image, StyleSheet, Text, View, TextInput } from "react-native";

export default function App() {
  const [goal, setGoal] = useState("");
  const [goalList, setGoalList] = useState([]);

  const handleGoalSet = (goals) => {
        setGoal(goals);
  };

  const handleAddGoalsList = () => {
    if(!goal)
    {
      return;
    }
    setGoalList((oldList) => [...oldList, goal]);
    setGoal("");
  };
  const handleDeleteGoals = () => {
    setGoalList([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.headingText}>Daily Goals</Text>
      </View>
      <View style={styles.goalContainer}>
        <TextInput
          style={styles.inputContainer}
          placeholder="Enter Your Goal"
          onChangeText={handleGoalSet}
          value={goal}
        ></TextInput>
        <Button title="Add Goals" onPress={handleAddGoalsList} />
      </View>
      <View style={styles.heading}>
        <Text style={styles.headingText}>Goals List</Text>
      </View>
      <View>
        <View style={styles.goalListContainer}>
          {goalList.map((goals, i) => (
            <Text key={i} style={styles.goalsList}>
              {i + 1 + ". " + goals}
            </Text>
          ))}
        </View>
        <View style={styles.clearGoalsContainer}>
          <Button title="Clear Goals" onPress={handleDeleteGoals} />
        </View>
      </View>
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
  goalContainer: {
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 2,
    alignItems: "center",
    marginBottom: 20,
  },
  goalListContainer: {},
  heading: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  headingText: {
    fontSize: 20,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: "grey",
    flex: 3,
    marginRight: 10,
  },
  clearGoalsContainer: {
    alignItems: "center",
  },
  goalsList: {
    fontSize: 17,
  },
});
