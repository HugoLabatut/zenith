import { ScrollView, StyleSheet, Text, View, Platform, Pressable, Linking } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useSafeArea, useSafeAreaInsets } from 'react-native-safe-area-context';
import appConfig from '../../../app.json';
import { MaterialIcons } from '@expo/vector-icons';


export default function Settings() {
    const router = useRouter();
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
            <Pressable 
                style={({pressed}) => [styles.pageButton, pressed && styles.pageButtonPressed]}
                onPress={() => {
                    if (/^https?:\/\//.test('https://znth.tv/')) {
                        Linking.openURL('https://znth.tv/').catch((e) => {
                            console.warn('Impossible d‘ouvrir le lien : ', e);
                        });
                    }
                }}
            >
                <MaterialIcons
                    name="public"
                    size={24}
                    color="#000"
                />
                <Text style={styles.pageButtonText}>Site web de zén!th</Text>
            </Pressable>
        </View>
        <View style={styles.row}>
            <Pressable style={({pressed}) => [styles.pageButton, pressed && styles.pageButtonPressed]} onPress={() => router.push('/settings/gdpr')}>
                <MaterialIcons
                    name="cookie"
                    size={24}
                    color="#000"
                />
                <Text style={styles.pageButtonText}>Cookies et données personnelles</Text>
            </Pressable>
        </View>
        <View style={styles.row}>
            <Pressable style={({pressed}) => [styles.pageButton, pressed && styles.pageButtonPressed]} onPress={() => router.push('/settings/legal')}>
                <MaterialIcons
                    name="info"
                    size={24}
                    color="#000"
                />
                <Text style={styles.pageButtonText}>Mentions légales</Text>
            </Pressable>
        </View>
        <View style={styles.row}>
            <Text style={styles.pageDesc}>
            © 2026 Azéna Group. Association Loi 1901. Les programmes diffusés sur l'antenne de zén!th appartiennent à leur(s) propriétaire(s) respectifs.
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
        flexDirection: 'row',
        margin: 3,
        padding: 7,
        backgroundColor: 'white',
        borderColor: '#E26900',
        borderWidth: 3,
        justifyContent: 'center',
        alignItems: 'center'
    },
    pageButtonPressed: {
        backgroundColor: '#888',
    },
    pageButtonIcon: {
        flex: 1
    },
    pageButtonText: {
        flex: 2,
        color: '#000',
        fontFamily: 'AzenaPremier',
        marginLeft: 5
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
