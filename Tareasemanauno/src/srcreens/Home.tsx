import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import {View, Text } from 'react-native'; 
import { RootStackParamList } from "../Navigation/StackNavigator";
import { CompositeScreenProps } from "@react-navigation/native";
import { TabsParamList } from "../Navigation/TabsNavigator";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";


type NestedProps = CompositeScreenProps<
BottomTabScreenProps<TabsParamList, 'HomeTab'>,
NativeStackScreenProps<RootStackParamList>


>;

export default function Home({route} : NestedProps) {
    //extracciom de propriedad de parametros de ruta por medio de destructuring
    const {email} = route.params;
    return (
        <View>
            <Text>Bienvenido, {email} </Text>
        </View>
    )
}