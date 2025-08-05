import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SafeAreaView } from 'react-native-safe-area-context';
import * as colors from './src/utilities/colors'
import SignIn from './src/screens/signIn'
import SignUp from './src/screens/signUp';
import Splash from './src/screens/splash';
import TaskScreen from './src/screens/tasksScreen'
import AddTaskScreen from './src/screens/addTaskScreen';
import EditTaskScreen from './src/screens/editTaskScreen';
import Profile from './src/screens/profile';
import { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';

const Stack = createNativeStackNavigator();

const App = () => {

  useEffect(() => {
    SplashScreen.hide()
  }, [])

  const screenOptions = {
    headerStyle: {
      backgroundColor: colors.buttonColor,
    },
    headerTintColor: colors.primaryLight,
    headerTitleStyle: {
      fontWeight: 'bold',
    },
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash" screenOptions={screenOptions}>
          <Stack.Screen name='Splash' component={Splash} options={{ headerShown: false }} />
          <Stack.Screen name='Sign In' component={SignIn} />
          <Stack.Screen name='Sign Up' component={SignUp} />
          <Stack.Screen name='Your Tasks' component={TaskScreen} />
          <Stack.Screen name='Add Task' component={AddTaskScreen} />
          <Stack.Screen name='Edit Task' component={EditTaskScreen} />
          <Stack.Screen name='Profile' component={Profile} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

export default App;