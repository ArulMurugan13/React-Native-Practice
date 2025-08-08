import {
  FlatList,
  Button,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import GoalItems from "./GoalItems";

const GoalList = ({ goalList, handleDeleteGoals }) => {
  return (
    <View style={styles.goalListSection}>
      <FlatList
        data={goalList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <GoalItems text={item} />}
        contentContainerStyle={styles.goalListContainer}
        ListFooterComponent={
          <View style={styles.clearGoalsContainer}>
            <Button title="Clear Goals" onPress={handleDeleteGoals} />
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  goalsList: {
    fontSize: 17,
  },
  goalListSection: {
    flex: 1,
    padding: 10,
    borderBottomWidth:2
  },

  goalListContainer: {
    flexGrow: 1,
    marginBottom: 10,
  },

  clearGoalsContainer: {
    marginVertical: 20,
    alignItems: "center",
  },
});

export default GoalList;
