import React from "react";
import { Button, TouchableOpacity } from "react-native";
import { View,Text,StyleSheet } from "react-native";

function ButtonScreen(){
    let counter= 0;
    function handlePress(){
        counter++;
        console.log("clicks:",counter)
    }


    return(
    <View style={styles.container}>
        <Text style={styles.title}>ButtonScreen</Text>
        <Text style={styles.subtitle}>Default Button</Text>

        <Button
            title="Click me"
            color="purple"
            onPress={handlePress}
        >
        </Button>

        <Text style={styles.subtitle}>TouchableOpacity</Text>
        <TouchableOpacity
            style={styles.costumButton}
            activeOpacity={0.5}
            onPress={handlePress}
        >
            <Text style={styles.buttonTxt}>Click Me</Text>
        </TouchableOpacity>

    </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:'#f1f1f1'
    },
    title:{
        fontSize:28,
        fontWeight:'bold',
        color:'#1e293b',
        marginBottom:20
    },
    subtitle:{
        fontSize:18,
        fontWeight:'bold',
        color:'#4a566b',
        marginTop:15,
        marginBottom:10
    },
    costumButton:{
        backgroundColor:'#3b79e4',
        padding:15,
        borderRadius:10,
        alignItems:'center'
    },
    buttonTxt:{
        fontSize:18,
        fontWeight:'bold',
        color:'#ffffff'
    }
})

export default ButtonScreen