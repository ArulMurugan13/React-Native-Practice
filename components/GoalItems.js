import { StyleSheet, Text } from "react-native";

const GoalItems = ({ text }) => {
  return <Text style={styles.goals}>{text}</Text>;
};

const styles = StyleSheet.create({
  goals: {
    fontSize: 17,
    marginTop: 10,
    backgroundColor: "grey",
    borderRadius: 3,
  },
});

export default GoalItems;
