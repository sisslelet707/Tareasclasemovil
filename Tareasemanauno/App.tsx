import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';

export default function App() {
  const [email, setEmail] = useState("");
  const [text, setText] = useState('');

  return (
    <View style={styles.container}> 
      <Text style={styles.title}>Hello World!</Text>
      
      {/* Se cambió type="default" a type="email" */}
      <CustomInput 
        onChangeText={setEmail} 
        value={email} 
        placeholder="Ingresa tu correo" 
        type="email" 
      />
      
      <CustomInput 
        onChangeText={setText} 
        value={text} 
        placeholder="Ingresa tu contraseña"
        type="password" 
      />
      
      {/* donde aparece el texto ingresado en el input, se mostrará en la pantalla */}
      <Text style={styles.previewText}>
        El correo ingresado es: <Text style={styles.bold}>{email}</Text>
      </Text>
      <Text style={styles.previewText}>
        La contraseña ingresada es: <Text style={styles.bold}>{text}</Text>
      </Text>

      <CustomButton 
        title="Boton1" 
        onPress={() => console.log("1")} 
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  previewText: {
    marginVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  bold: {
    fontWeight: 'bold',
  },
});
