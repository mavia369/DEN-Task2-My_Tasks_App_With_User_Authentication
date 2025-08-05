import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import DeleteModal from "../modals/deleteModal";
import * as colors from '../../utilities/colors';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Separator from "../separator";
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import Toast from "../toast";
import database from "@react-native-firebase/database";
import auth from "@react-native-firebase/auth";

const TaskCard = ({ item, navigation }) => {
  const [showDelModal, setShowDelModal] = useState(false);
  const userId = auth().currentUser?.uid;

  const handleDelete = async (taskId) => {
    try {
      await database().ref(`/users/${userId}/tasks/${taskId}`).remove();
    } catch (error) {
      Toast("Error", "Could not delete task");
    }
    Toast('Task Deleted.');
  };

  return (
    <View style={styles.cardContainer}>
      <DeleteModal
        showDelModal={showDelModal}
        setShowDelModal={setShowDelModal}
        onConfirmDelete={() => handleDelete(item.id)}
      />

      <View style={styles.headerRow}>
        <Text style={styles.title}>{item.title}</Text>

        <Menu>
          <MenuTrigger>
            <Icon name="dots-vertical" size={30} color={colors.SecondaryDark} />
          </MenuTrigger>

          <MenuOptions customStyles={styles.menuOptions}>
            <MenuOption onSelect={() => navigation.navigate("Edit Task", { task: item })}>
              <View style={styles.menuRow}>
                <Text style={styles.menuText}>Edit</Text>
                <Icon name="pencil" size={20} color={colors.SecondaryDark} style={styles.menuIcon} />
              </View>
            </MenuOption>

            <Separator />

            <MenuOption onSelect={() => setShowDelModal(true)}>
              <View style={styles.menuRow}>
                <Text style={[styles.menuText, styles.dangerText]}>Delete</Text>
                <Icon name="delete" size={20} color={colors.danger} style={styles.menuIcon} />
              </View>
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>

      <Separator color={colors.green} />

      <Text style={styles.description}>{item.description}</Text>

      <View style={styles.footerRow}>
        <Text style={styles.date}>{item.date}</Text>
        <Text
          style={[
            styles.priority,
            {
              backgroundColor:
                item.priority === 'High' ? colors.danger :
                  item.priority === 'Medium' ? colors.olive :
                    item.priority === 'Low' ? colors.green : colors.gray,
            }
          ]}
        >
          Priority: {item.priority}
        </Text>
      </View>
    </View>
  );
};

export default TaskCard;

const styles = StyleSheet.create({
  cardContainer: {
    margin: 10,
    borderRadius: 30,
    padding: 20,
    backgroundColor: colors.primaryDark,
    elevation: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    color: colors.SecondaryDark,
    fontWeight: 'bold',
  },
  menuOptions: {
    optionsWrapper: {
      backgroundColor: colors.primaryLight,
      padding: 8,
      borderRadius: 10,
      elevation: 5,
      position: 'absolute',
      top: 30,
      right: 10,
    },
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuText: {
    color: colors.SecondaryDark,
    fontSize: 16,
  },
  dangerText: {
    color: colors.danger,
  },
  menuIcon: {
    marginLeft: 8,
  },
  description: {
    fontSize: 16,
    marginBottom: 30,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  priority: {
    fontSize: 14,
    fontWeight: 'bold',
    padding: 6,
    borderRadius: 10,
    color: 'white',
  },
});
