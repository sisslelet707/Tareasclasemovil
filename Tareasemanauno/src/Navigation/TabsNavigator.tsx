import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { Profile } from "../srcreens/features/Profile";
import Settings from "../srcreens/features/Settings";
import Home from "../srcreens/Home";

//1. declarar el tipado de las pantallas con sus parametros
export type TabsParamList = {
    Profile: undefined,
    Settings: undefined, 
    HomeTab: {email:string},
};

//2. crear el tabs navigator encargado de manejar la navegacion por pestañas
const Tab = createBottomTabNavigator<TabsParamList>();

//3. utilizar el navegador por tabs
export default function TabNavigator (){
    return(
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap = "help-outline";

                    if (route.name === "HomeTab") {
                        iconName = focused ? "home" : "home-outline";
                    } else if (route.name === "Settings") {
                        iconName = focused ? "settings" : "settings-outline";
                    } else if (route.name === "Profile") {
                        iconName = focused ? "person" : "person-outline";
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: "#007AFF",
                tabBarInactiveTintColor: "gray",
            })}
        >
            <Tab.Screen name='Profile' component={Profile} />
            <Tab.Screen name='Settings' component={Settings}/>
            <Tab.Screen name='HomeTab' component={Home} initialParams={{email:"usuario"}} />
        </Tab.Navigator>
    )
}
