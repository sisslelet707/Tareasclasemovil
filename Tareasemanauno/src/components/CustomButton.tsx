import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type CustomButtonProps = {
    title: string;
    onPress: () => void;
    variant?: "primary" | "secondary" | "tertiary";
}

export default function CustomButton({title, onPress, variant='primary'}: CustomButtonProps) {
    const styles = getstyles(variant);
    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.buttonTitle}> {title} </Text>
        </TouchableOpacity>
    );
}

const getstyles = (variant: "primary" | "secondary" | "tertiary") => 
    StyleSheet.create({
    button: {
        backgroundColor: variant === 'primary' ? 'navy' : variant === 'secondary' ? 'lightblue'  : variant === 'tertiary' ? 'black' : 'gray',
        borderRadius: 5,
        width: 150,
    },
    buttonTitle: {
        color: variant === 'primary' ? 'white' : variant === 'secondary' ? 'black'  : variant === 'tertiary' ? 'white' : 'black',

    }
});

  