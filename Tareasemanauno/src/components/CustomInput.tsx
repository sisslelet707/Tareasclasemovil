import { MaterialIcons } from "@expo/vector-icons";
import React, { useState, useEffect } from "react";
import { TextInput, StyleSheet, View, KeyboardTypeOptions, TouchableOpacity, Text } from 'react-native';

type CustomInputProps = {
  onChangeText: (text: string) => void;
  value: string;
  placeholder: string;
  type?: "default" | "password" | "email" | "number";
}

export default function CustomInput({ onChangeText, value, placeholder, type = "default" }: CustomInputProps) {
  console.log("type recibido:", type);
  const isPasswordType = type === "password";
  const [isSecureText, setIsSecureText] = useState(isPasswordType);

  useEffect(() => {
    setIsSecureText(isPasswordType);
  }, [type]);

  const getError = () => {
    if (type === "email" && value.trim().length > 0 && !value.includes("@")) {
      return "El correo es inválido";
    }
    if (type === "password" && value.length > 0 && value.length < 4) {
      return "La contraseña es débil";
    }
    return null;
  };

  const error = getError();

  const iconName: (keyof typeof MaterialIcons.glyphMap) | undefined =
    type === "password" ? "lock" :
    type === "email" ? "alternate-email" : undefined;

  const keyboardType: KeyboardTypeOptions =
    type === "email" ? "email-address" :
    type === "number" ? "numeric" :
    "default";

  return (
    <View style={styles.wrapper}>
      <View style={[styles.inputContainer, error ? styles.inputError : null]}>
        {iconName && <MaterialIcons name={iconName} size={22} color="gray" />}

        <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={value}
          placeholder={placeholder}
          keyboardType={keyboardType}
          secureTextEntry={isPasswordType && isSecureText}
          autoCapitalize="none"
        />

        {isPasswordType && (
          <TouchableOpacity onPress={() => setIsSecureText(!isSecureText)}>
            <MaterialIcons
              name={isSecureText ? "visibility-off" : "visibility"}
              size={22}
              color="gray"
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
    width: '100%',
  },
  inputContainer: {
    backgroundColor: '#f0f0f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 9,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 15,
    height: 50,
  },
  input: {
    flex: 1,
    paddingHorizontal: 10,
    color: '#000',
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});