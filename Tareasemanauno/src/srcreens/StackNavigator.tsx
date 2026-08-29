import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RegisterScreen from './Register';
import HomeScreen from './Home';
import LoginScreen from './Login';
import Login from './Login';
import Register from './Register';
import Home from './Home';

//1. Declarar el tipado de las pantallas con sus parámetros
export type RootStackParamList = {
    LoginScreen: undefined,
    HomeScreen: { email: string },
    RegisterScreen: undefined,
};

//2.El paso 2 es crear el stack navigator encargado de manejar la navegacion
const Stack = createNativeStackNavigator<RootStackParamList>();

//3.utilizar el stack de navegacion
export default function StackNavigator() {
    return (

        <Stack.Navigator initialRouteName='LoginScreen'>
            <Stack.Screen name='LoginScreen' component={Login} />
            <Stack.Screen name='HomeScreen' component={Home} />
            <Stack.Screen name='RegisterScreen' component={Register} />

        </Stack.Navigator>

    );

}

