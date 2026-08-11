import { ScrollView, View, Text, StyleSheet, Button } from 'react-native';
import { Stack } from 'expo-router';

export default function Tab() {
    return(
        <ScrollView style={styles.container}>
            <Stack.Screen
            options={{
                headerShown: true
            }}
            />
            <View style={styles.row}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Test</Text>
                    <Button title='Test'></Button>
                </View>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Test</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    row: {
        flexDirection: 'row',
        width: '100%',
        gap: 10
    },
    section: {
        flex: 1,
        height: 100,
        backgroundColor: '#FF9500',
        padding: 10,
    },
    sectionTitle: {
        fontSize: 26,
    }
});
