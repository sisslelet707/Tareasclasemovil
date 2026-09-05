import React from "react"
import { View, Text, Button, StyleSheet } from "react-native";



export const Profile = () => {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Profile Screen</Text>
             {}
            <Button 
        title="Cerrar Sesión" 
        onPress={() => {}} />
      {}<Button 
        title="Ir Atrás" 
        onPress={() => {}} />
        
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});







    


