import { ScrollView, StyleSheet, Text, View, Platform, Pressable } from 'react-native';
import { useSafeArea, useSafeAreaInsets } from 'react-native-safe-area-context';
import appConfig from '../../../app.json';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';


export default function Settings() {
    const insets = useSafeAreaInsets();

    return(
        <ScrollView 
            style={styles.container}
            contentContainerStyle={{
                paddingTop: Platform.OS === 'android'
                    ? insets.top
                    : 0,
            }}
        >
        <Text style={styles.pageTitle}>Paramètres</Text>
        <View style={styles.row}>
            <Pressable style={({pressed}) => [styles.pageButton, pressed && styles.pageButtonPressed]}>
                <MaterialIcons
                    name="notifications"
                    size={24}
                    color="#000"
                />
                <Text style={styles.pageButtonText}>Notifications</Text>
            </Pressable>
        </View>
        <View style={styles.row}>
            <Text style={styles.pageDesc}>
            © 2026 Azéna Group. Association Loi 1901. Les programmes diffusés sur les antennes de zén!th et de Club 21 appartiennent à leur(s) propriétaire(s) respectifs.
            </Text>
            <Text style={styles.pageDesc}>Version de l'application : {appConfig.expo.version}</Text>
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    pageTitle: {
        fontSize: 26,
        fontFamily: "AzenaPremierBold",
        marginBottom: 5
    },
    pageButton: {
        margin: 3,
        padding: 7,
        backgroundColor: 'white',
        borderColor: '#E26900',
        borderWidth: 3
    },
    pageButtonPressed: {
        backgroundColor: '#888',
    },
    pageButtonText: {
        flex: 1,
        color: '#000',
        fontFamily: 'AzenaPremier'
    },
    container: {
        padding: 10,
    },
    pageDesc: {
        fontFamily: 'AzenaPremier',
        marginBottom: 10,
        fontSize: 16
    },
    row: {
        flexDirection: 'column',
        gap: 10,
        marginBottom: 10
    },
})
