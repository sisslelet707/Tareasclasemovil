import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { View, Text, Button, StyleSheet } from 'react-native'; 
import { RootStackParamList } from "../Navigation/StackNavigator";
import { CompositeScreenProps, useNavigation } from "@react-navigation/native";
import { TabsParamList } from "../Navigation/TabsNavigator";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

type NestedProps = CompositeScreenProps<
  BottomTabScreenProps<TabsParamList, 'HomeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function Home({ route }: NestedProps) {
  // Extracción de propiedad de parámetros de ruta por medio de destructuring
  const { email } = route.params;
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido, {email}</Text>
      
      <Button 
        title="Ir a Preferencias de Usuario" 
        onPress={() => navigation.navigate('SettingsTab')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});