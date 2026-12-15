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

            </Button>
        </View>
    )
}

export default MARScreen