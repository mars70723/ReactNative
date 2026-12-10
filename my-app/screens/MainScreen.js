import React from "react";
import { View,Text, Button, StyleSheet } from "react-native";
import MovieCard from "../components/MovieCard";
function MainScreen({navigation}){
    return(
        <View>
            <Text>Hello from main screen</Text>
     
        <MovieCard
            title="Interstallar"
            year={2014}
            genre= "Sci-fi"
            rating={8.7}
        />
        <MovieCard
            title="The Odessay"
            year={2026}
            genre= "Sci-fi"
            rating={9.7}
        />
        <MovieCard
            title="The Dark Knight"
            year={2008}
            genre= "Action"
            rating={8.9}
        />
        <Button 
            title="Go to MarsScreen"
            onPress={() => navigation.navigate('List')}
        />
        <Button
            title="Go to List Screen"
            onPress={() => navigation.navigate('List')}
        />


    </View>
    );
}

export default MainScreen