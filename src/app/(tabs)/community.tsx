import { Link, useRouter } from 'expo-router';
import { Image, Button, Pressable, ScrollView, StyleSheet, Text, View, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Community() {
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
            <Text style={styles.pageTitle}>Communauté AZÉNA</Text>
            <View style={styles.row}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Nos partenaires</Text>
                    <Image style={styles.sectionImage} source={require('@/assets/images/partners.png')} ></Image>
                    <Pressable 
                    onPress={() => router.push('/partners')} 
                    style={({pressed}) => [styles.pageButton, pressed && styles.pageButtonPressed]}>
                        <Text style={styles.pageButtonText}>Découvrir</Text>
                    </Pressable>
                </View>
            </View>
            <View style={styles.row}>
                <View style={styles.section}>
                    <Text style={styles.sectionText}>Cette publicité est une source de revenus pour nous</Text>
                    <Text>Publicité</Text>
                </View>
            </View>
            <View style={styles.row}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>???</Text>
                    <Text style={styles.sectionText}>Dans une prochaine version</Text>
                </View>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>???</Text>
                    <Text style={styles.sectionText}>Dans une prochaine version</Text>
                </View>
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
        color: '#000',
        fontFamily: 'AzenaPremier'
    },
    container: {
        padding: 10,
    },
    row: {
        flexDirection: 'row',
        width: '100%',
        gap: 10,
        marginBottom: 10
    },
    section: {
        flex: 1,
        alignItems: 'center',
        height: 'auto',
        backgroundColor: '#FFBD2D',
        borderColor: '#E26900',
        borderWidth: 5,
        padding: 10,
    },
    sectionTitle: {
        fontSize: 26,
        textAlign: 'center',
        fontFamily: 'AzenaPremierBold'
    },
    sectionText: {
        fontFamily: 'AzenaPremier'
    },
    sectionImage: {
        margin: 5,
        height: 171,
        width: 305,
    }
});
