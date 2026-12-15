
import React from "react";
import { Text, View, StyleSheet } from "react-native";

function SecondScreen({ title, name, surname, age }) {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>{title}</Text>

                <Text style={styles.text}>
                    Name: {name}
                </Text>

                <Text style={styles.text}>
                    Surname: {surname}
                </Text>

                <Text style={styles.text}>
                    Age: {age}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#021d38",
        padding: 20,
        justifyContent: "center",
    },

    card: {
        backgroundColor: "#400fb3",
        padding: 25,
        borderRadius: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#658fd3",
        elevation: 5,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#ffffff",
        marginBottom: 15,
        textAlign: "center",
    },

    text: {
        fontSize: 17,
        color: "#ffffff",
        marginBottom: 10,
    },
});

export default SecondScreen;
