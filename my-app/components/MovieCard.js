import React from "react";
import { View, Text } from "react-native-web";

function MovieCard({title, year, genre, rating}){
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.text}>year:{year}</Text>
            <Text style={styles.text}>genre:{genre}</Text>
            <Text style={styles.rating}>rating:{rating}</Text>
        </View>
    )
}

const styles = StyleSheet.create({

    card:{
        backgroundColor: '#ffffff',
        padding: 20,
        margin: 10,
        borderRadius:1,
        borderColor:'#dddddd'
    },
    title:{
        fontSize:24,
        fontWeight:'bold',
        color:'#222222'
    },
    text:{
        fontSize:16,
        marginBottom:5,
        color: '#5555555'
    },
    rating:{
        fontSize:18,
        fontWeight:'bold',
        marginTop:10
    }



})

export default MovieCard