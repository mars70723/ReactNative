import React from "react";
import { Button } from "react-native";
import { View,Text } from "react-native";

const MARScreen =()=>{
    return(
        <View>
            <Text>Hello from MARScreen</Text>

            <Button
                title="go to Main Screen"
                onPress={()=> navigation.navigate('Main')}
            >
            
            <SecondScreen
                name = "Filan"
                surname = "Fisteku"
                age = "18"
            />
            <SecondScreen
                name = "Fisteku"
                surname = "Filan"
                age = "81"
            />
            <SecondScreen
                name = "Mars"
                surname = "Lushtaku"
                age = "16"
            />
            

            

            </Button>
        </View>
    )
}

export default MARScreen














