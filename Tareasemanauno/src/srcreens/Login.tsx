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
                title="Iniciar secion" 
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