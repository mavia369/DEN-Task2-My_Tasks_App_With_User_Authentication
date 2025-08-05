import { useEffect } from "react";
import { View } from "react-native";
import auth from "@react-native-firebase/auth";

const Splash = ({ navigation }) => {
  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged((user) => {
      if (user) {
        //using 'reset' to prevent the back button from appearing in the  header
        navigation.reset({ index: 0, routes: [{ name: 'Your Tasks' }] });
      } else {
        navigation.reset({ index: 0, routes: [{ name: 'Sign In' }] });
      }
    });
  }, []);

  return (
    <View style={{ flex: 1}}></View>
  );
};

export default Splash;
