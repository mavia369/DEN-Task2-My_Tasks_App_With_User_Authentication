import React, { useState } from "react";
import { StyleSheet, View, Text } from "react-native";
import { TextInput, Button, RadioButton } from 'react-native-paper';
import * as colors from '../utilities/colors';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';
import Toast from "../components/toast";
import database from "@react-native-firebase/database";
import auth from "@react-native-firebase/auth";

const EditTaskScreen = ({ route, navigation }) => {
  const userId = auth().currentUser?.uid;
  const task = route.params.task;

  const [title, setTitle] = useState(task.title);
  const [description, setdescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);
  const [date, setDate] = useState(task.date);
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleEditTask = async (taskId) => {
    const finalTitle = title.trim() !== '' ? title : 'Untitled Task';
    const finalDescription = description.trim() !== '' ? description : 'No description';
    const finalDate = date !== '' ? date : 'No date selected';
    const finalPriority = priority !== '' ? priority : 'Not set';

    try {
      await database().ref(`/users/${userId}/tasks/${taskId}`).update({
        title: finalTitle,
        description: finalDescription,
        date: finalDate,
        priority: finalPriority,
      });
    } catch (error) {
      Toast("Error", "Could not update task");
    }

    Toast('Task Updated!');
    navigation.reset({ index: 0, routes: [{ name: 'Your Tasks' }] });
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Title"
        value={title}
        mode="outlined"
        multiline={true}
        outlineColor={colors.primaryDark}
        activeOutlineColor={colors.buttonColor}
        onChangeText={setTitle}
        style={styles.textInput}
      />

      <TextInput
        label="Description"
        value={description}
        mode="outlined"
        multiline={true}
        outlineColor={colors.primaryDark}
        activeOutlineColor={colors.buttonColor}
        onChangeText={setdescription}
        style={styles.textInput}
      />

      <Text style={styles.label}>Date:</Text>

      <View style={styles.datePickerButtonContainer}>
        <Button
          style={styles.datePickerButton}
          labelStyle={styles.datePickerLabel}
          onPress={() => setOpenDatePicker(true)}
        >
          <View style={styles.datePickerContent}>
            <Icon
              name="calendar"
              size={20}
              color={colors.primaryDark}
              style={styles.calendarIcon}
            />
            <Text style={styles.datePickerText}>
              {date ? `Selected: ${date}` : 'Select Date'}
            </Text>
          </View>
        </Button>
      </View>

      <DatePicker
        modal
        open={openDatePicker}
        date={selectedDate}
        mode="date"
        buttonColor="deeppink"
        dividerColor="lime"
        onConfirm={(dateValue) => {
          setOpenDatePicker(false);
          setSelectedDate(dateValue);
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const day = dateValue.getDate().toString().padStart(2, '0');
          const month = months[dateValue.getMonth()];
          const year = dateValue.getFullYear();
          const formatted = `${day}-${month}-${year}`;
          setDate(formatted);
        }}
        onCancel={() => {
          setOpenDatePicker(false);
        }}
      />

      <Text style={styles.label}>Priority:</Text>

      <RadioButton.Group
        onValueChange={(newValue) => setPriority(newValue)}
        value={priority}
      >
        <View style={styles.radioGroup}>
          {['Low', 'Medium', 'High'].map((priority_, index) => (
            <View key={index} style={styles.optionsContainer}>
              <RadioButton value={priority_} color={colors.primaryDark} />
              <Text>{priority_}</Text>
            </View>
          ))}
        </View>
      </RadioButton.Group>

      <View style={styles.submitButtonContainer}>
        <Button
          style={styles.submitButton}
          labelStyle={styles.buttonLabel}
          onPress={() => handleEditTask(task.id)}
        >
          Save Edits
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  textInput: {
    marginVertical: 5,
  },
  label: {
    marginTop: 14,
    marginBottom: 4,
    fontWeight: 'bold',
    fontSize: 16,
  },
  datePickerButtonContainer: {
    alignItems: 'flex-start',
  },
  datePickerButton: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primaryDark,
  },
  datePickerLabel: {
    color: colors.primaryDark,
  },
  datePickerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarIcon: {
    marginRight: 8,
  },
  datePickerText: {
    color: colors.primaryDark,
    fontWeight: 'bold',
  },
  radioGroup: {
    flexDirection: 'row',
  },
  optionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  submitButtonContainer: {
    alignItems: 'flex-end',
  },
  submitButton: {
    backgroundColor: colors.buttonColor,
    marginTop: 20,
  },
  buttonLabel: {
    fontSize: 15,
    paddingHorizontal: 20,
    color: colors.primaryLight,
  },
});

export default EditTaskScreen;
