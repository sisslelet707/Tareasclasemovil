import {View, Text, StyleSheet} from 'react-native';
import { useState } from 'react';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';


export default function Login({navigation} : any) {
     const [email, setEmail] = useState("");
    const [text, setText] = useState('');

    const handleLogin = () => {
      //navegacion a un tab dentro del componenete tabs navigator registrado en el stack navigator, pasando parametros a la pantalla HomeTab
      navigation.navigate('UserTabs', {screen:'HomeTab', params: {email}});

    }

    return (
        <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <CustomInput
        onChangeText={setEmail}
        value={email}
        placeholder={"Ingresa tu email"}
        type="email"
      />
      <CustomInput
        onChangeText={setEmail}
        value={email}
        placeholder={"Ingresa tu contraseña"}
        type="password"
      />
      <CustomButton
        title="Iniciar Sesion"
        onPress={handleLogin}
      />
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