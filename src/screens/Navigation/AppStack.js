import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Home as HomeIcon, Droplet, BarChart2, User, Settings as SettingsIcon } from "react-native-feather";
import CustomDrawer from "../components/CustomDrawer";
import HomeScreen from "../HomeScreen";
import TransfusionScreen from "../TransfusionScreen";
import BloodStatusScreen from "../BloodStatusScreen";
import ProfileScreen from "../ProfileScreen";
import SettingsScreen from "../SettingsScreen";

const Drawer = createDrawerNavigator();

const AppStack = () => {
  return (
    <Drawer.Navigator
      useLegacyImplementation={false}
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{ headerTintColor: "#8b0000", headerTitle: "" }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{ drawerIcon: ({size}) => <HomeIcon stroke="#8b0000" width={size} height={size} /> }}
      />
      <Drawer.Screen
        name="Transfusion"
        component={TransfusionScreen}
        options={{ drawerIcon: ({size}) => <Droplet stroke="#8b0000" width={size} height={size} /> }}
      />
      <Drawer.Screen
        name="Blood Status"
        component={BloodStatusScreen}
        options={{ drawerIcon: ({size}) => <BarChart2 stroke="#8b0000" width={size} height={size} /> }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ drawerIcon: ({size}) => <User stroke="#8b0000" width={size} height={size} /> }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ drawerIcon: ({size}) => <SettingsIcon stroke="#8b0000" width={size} height={size} /> }}
      />
    </Drawer.Navigator>
  );
};

export default AppStack;
