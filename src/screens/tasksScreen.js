import React, { useEffect, useLayoutEffect, useState } from "react";
import { View, FlatList, StyleSheet, Text, ActivityIndicator } from "react-native";
import TaskCard from "../components/cards/taskCard";
import { FAB } from 'react-native-paper';
import * as colors from '../utilities/colors';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import auth from "@react-native-firebase/auth";
import database from "@react-native-firebase/database";
import useDisableBackButton from "../components/hooks/useDisableBack";

const TasksScreen = ({ navigation }) => {
  useDisableBackButton();

  const userId = auth().currentUser?.uid;
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerRight}>
          <Text style={styles.headerName}>{name}</Text>
          <Icon
            name="account"
            size={30}
            color={colors.buttonColor}
            style={styles.headerIcon}
            onPress={() => {
              navigation.navigate('Profile');
            }}
          />
        </View>
      ),
    });
  }, [navigation, name]);

  useEffect(() => {
    if (!userId) return;

    const userRef = database().ref(`/users/${userId}`);

    userRef.child("name").once("value", snapshot => {
      setName(snapshot.val());
    });

    const tasksRef = userRef.child("tasks");
    tasksRef.on("value", snapshot => {
      const taskData = snapshot.val() || {};
      const taskList = Object.entries(taskData).map(([id, item]) => ({
        id,
        ...item
      }));
      setTasks(taskList);
      setLoading(false);
    });

    return () => tasksRef.off("value");
  }, [userId]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.buttonColor} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Icon name="clipboard-text-outline" size={60} color={colors.gray} />
          <Text style={styles.emptyTitle}>No tasks yet</Text>
          <Text style={styles.emptySubtitle}>Tap the + button to add your first task!</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => <TaskCard item={item} navigation={navigation} />}
          contentContainerStyle={styles.flatListContent}
        />
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('Add Task')}
        label={"Add-Task"}
        color={colors.primaryLight}
      />
    </View>
  );
};

export default TasksScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerName: {
    fontSize: 15,
    marginRight: 10,
    color: colors.primaryLight,
    fontWeight: 'bold',
  },
  headerIcon: {
    backgroundColor: colors.primaryLight,
    borderRadius: 24,
    padding: 4,
    marginBottom: 5,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 20,
    right: 0,
    bottom: 0,
    backgroundColor: colors.buttonColor,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.gray,
    marginTop: 15,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flatListContent: {
    paddingBottom: 80,
  },
});
