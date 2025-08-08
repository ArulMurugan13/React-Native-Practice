import { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

const AddGoal = ({ addGoalToList }) => {
  const [goal, setGoal] = useState("");

  const handleGoalSet = (goals) => {
    setGoal(goals);
  };

  const goalHandler = () => {
    addGoalToList(goal);
    setGoal("");
  };

  return (
    <View style={styles.goalContainer}>
      <TextInput
        style={styles.inputContainer}
        placeholder="Enter Your Goal"
        onChangeText={handleGoalSet}
        value={goal}
      ></TextInput>
      <Button title="Add Goals" onPress={goalHandler} />
    </View>
  );
};

const styles = StyleSheet.create({
  goalContainer: {
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 2,
    alignItems: "center",
    marginBottom: 20,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: "grey",
    flex: 3,
    marginRight: 10,
  },
});

export default AddGoal;