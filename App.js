import React, {useState, useEffect} from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from '@react-navigation/stack';
import {firebase} from './firebase';
import { GestureHandlerRootView } from 'react-native-gesture-handler';



import LogScreen from './src/screens/LogScreen';
import SignUp from "./src/screens/SignUp";
import AppStack from './src/screens/Navigation/AppStack';



const Stack=createStackNavigator();

function App(){
  const[initializing, setInitializing] = useState(true);
  const[user, setUser] = useState();
  
  function onAuthStateChanged(user){
    setUser(user);
    if(initializing) setInitializing(false);
  }
  useEffect(()=> {
    const subscriber = firebase.auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber;
  },[]);
  if (initializing) return null;
  if(!user){
    return(
      <Stack.Navigator screenOptions={{ headerShown: false }}>
<Stack.Screen
name='Login'
component={LogScreen}
/>
<Stack.Screen
name='SignUp'
component={SignUp}
/>
      </Stack.Navigator>
    );
  }
  return <AppStack />;
}

export default() => {
  return(
    <NavigationContainer>
      <App />
    </NavigationContainer>
  )
}
