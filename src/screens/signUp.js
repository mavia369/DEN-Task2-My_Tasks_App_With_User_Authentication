import { useState } from "react";
import { Text, View, Alert, StyleSheet } from "react-native";
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import { Button, TextInput } from "react-native-paper";
import * as colors from '../utilities/colors';
import Toast from "../components/toast";
import useDisableBackButton from "../components/hooks/useDisableBack";

const SignUp = ({ navigation }) => {
    useDisableBackButton();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSignUp = async () => {
        if (!name || !email || !password) {
            Toast("Please fill all fields");
            return;
        }

        try {
            const userCredential = await auth().createUserWithEmailAndPassword(email, password);
            const userId = userCredential.user.uid;
            // Storing name in realtime database
            await database().ref(`/users/${userId}`).set({
                name,
            });
            //automatic navigation to [splash->your tasks] handled by auth
        } catch (error) {
            Alert.alert("Sign Up Error", error.message);
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                label="Name"
                placeholder="William Smith"
                placeholderTextColor={colors.gray}
                value={name}
                mode="outlined"
                outlineColor={colors.primaryDark}
                activeOutlineColor={colors.buttonColor}
                onChangeText={setName}
                style={styles.textInput}
            />

            <TextInput
                label="Email"
                placeholder="user@gmail.com"
                placeholderTextColor={colors.gray}
                value={email}
                mode="outlined"
                outlineColor={colors.primaryDark}
                activeOutlineColor={colors.buttonColor}
                onChangeText={setEmail}
                style={styles.textInput}
            />

            <TextInput
                label="Password"
                placeholder="at least 6 characters long"
                placeholderTextColor={colors.gray}
                value={password}
                mode="outlined"
                outlineColor={colors.primaryDark}
                activeOutlineColor={colors.buttonColor}
                onChangeText={setPassword}
                style={styles.textInput}
                secureTextEntry={!showPassword}
                right={
                    <TextInput.Icon
                        icon={showPassword ? "eye-off" : "eye"}
                        onPress={() => setShowPassword(!showPassword)}
                    />
                }
            />

            <View style={styles.signUpButtonContainer}>
                <Button
                    style={styles.signUpButton}
                    labelStyle={styles.buttonLabel}
                    onPress={handleSignUp}
                >
                    Sign Up
                </Button>
            </View>

            <View style={styles.signInPrompt}>
                <Text style={styles.signInText}>
                    Already have an account?
                    <Text
                        onPress={() => {
                            navigation.reset({ index: 0, routes: [{ name: 'Sign In' }] });
                        }}
                        style={styles.signInLink}
                    >
                        {" "}Sign In
                    </Text>
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    textInput: {
        marginVertical: 5,
    },
    signUpButtonContainer: {
        alignItems: 'flex-end',
    },
    signUpButton: {
        backgroundColor: colors.buttonColor,
        marginTop: 20,
    },
    buttonLabel: {
        fontSize: 15,
        paddingHorizontal: 20,
        color: colors.primaryLight,
    },
    signInPrompt: {
        marginTop: 50,
    },
    signInText: {
        fontSize: 18,
    },
    signInLink: {
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
});

export default SignUp;
