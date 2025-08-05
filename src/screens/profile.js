import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import auth from "@react-native-firebase/auth";
import database from "@react-native-firebase/database";
import { Button } from "react-native-paper";
import * as colors from '../utilities/colors';

const Profile = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const userId = auth().currentUser?.uid;

    useEffect(() => {
        const currentUser = auth().currentUser;

        if (currentUser && userId) {
            setEmail(currentUser.email);
            database()
                .ref(`/users/${userId}/name`)
                .once('value')
                .then(snapshot => {
                    const nameFromDB = snapshot.val();
                    setName(nameFromDB || "No Name");
                });
        }
    }, [userId]);

    const handleLogout = async () => {
        await auth().signOut();
        //automatic navigation to [splash->sign in] handled by auth
    };

    return (
        <View style={styles.container}>
            <View style={styles.infoBox}>
                <Text style={styles.label}>Name:</Text>
                <Text style={styles.value}>{name}</Text>
            </View>

            <View style={styles.infoBox}>
                <Text style={styles.label}>Email:</Text>
                <Text style={styles.value}>{email}</Text>
            </View>

            <Button
                mode="contained"
                style={styles.logoutButton}
                labelStyle={styles.buttonLabel}
                onPress={handleLogout}
            >
                Sign Out
            </Button>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    heading: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 30
    },
    infoBox: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.gray,
    },
    value: {
        fontSize: 18,
        marginTop: 4
    },
    logoutButton: {
        marginTop: 40,
        backgroundColor: colors.danger,
        alignSelf: "flex-start"
    },
    buttonLabel: {
        color: colors.primaryLight,
        fontSize: 16,
        paddingHorizontal: 10,
    }
});

export default Profile;
