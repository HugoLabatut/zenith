import { View, Text, Pressable, StyleSheet, ScrollView, Image, Linking, Platform } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


interface Partner {
    name: string;
    desc: string;
    url: string;
    logoUrl: string;
};

export default function Partners() {
    const insets = useSafeAreaInsets();

    // Temporaire, en attendant une API (stp Yann merci xD)

    const partners: Partner[] = [
        {
            name: 'Radio Pulse',
            desc: 'Radio locale à Alençon',
            url: 'https://radiopulse.fr/',
            logoUrl: 'https://znth.tv/images/partenaires/logo_radiopulse.jpg'
        },
        {
            name: 'BIJ Orne',
            desc: 'Bureau d‘informations jeunesse d‘Alençon',
            url: 'https://bij-orne.com/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-bij.png'
        },
        {
            name: 'La Luciole',
            desc: 'Scènes de musiques actuelles d‘Alençon',
            url: 'https://wwww.laluciole.org/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-luciole.png'
        },
        {
            name: 'DidiProd',
            desc: 'Société de production',
            url: 'https://didiprod.fr/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-didiprod.jpg'
        },
        {
            name: 'Odyssée',
            desc: 'Société de production',
            url: 'https://odysee-eo.fr/',
            logoUrl: 'https://odyssee-eo.fr/wp-content/uploads/2026/06/ODYSSEE-scaled.png'
        },
        {
            name: 'US Alençonnaise 61',
            desc: 'Club de football d‘Alençon (National 2)',
            url: 'https://www.facebook.com/p/US-Alen%C3%A7on-61-61577332112097/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-usalencon.jpg'
        },
        {
            name: 'Ville d‘Alençon',
            desc: 'Ville mère d‘Azéna',
            url: 'https://www.alencon.fr/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-alencon.png'
        },
        {
            name: 'Département de l‘Orne',
            desc: 'Département de résidence d‘Azéna',
            url: 'https://www.alencon.fr/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-orne.webp'
        },
        {
            name: 'CAF Orne',
            desc: 'Caise des allocations familiales de l‘Orne',
            url: 'https://www.alencon.fr/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-caf-orne.jpg'
        },
        {
            name: '40media Group',
            desc: 'Groupe média',
            url: 'https://www.40mediagroup.com/',
            logoUrl: 'https://znth.tv/images/partenaires/logo-40media.png'
        }
    ];

    const router = useRouter();

    return(
        <ScrollView 
            style={styles.container}
            contentContainerStyle={{
                paddingBottom: insets.bottom + 20,
            }}
        >
            <Stack.Screen 
                options={{
                    headerTitle: 'Nos partenaires',
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontFamily: 'AzenaPremierBold'
                    },
                    headerStyle: {
                        backgroundColor: '#FF6A00'
                    },
                    headerLeft: () => (
                        <Pressable onPress={() => router.back()} style={({pressed}) => [styles.headerButton, pressed && styles.headerButtonPressed]}>
                            <Text style={styles.headerButtonText}>Retour</Text>
                        </Pressable>
                    )
                }}
            />
            <Text style={styles.pageDesc}>
                Retrouvez tous nos partenaires ainsi que leur site respectif.
            </Text>
            {partners.map((item) => (
                <View style={styles.partnerContent} key={item.name}>
                    <Image source={{uri: item.logoUrl}} style={styles.partnerImage} />
                    <View style={styles.partnerInfo}>
                        <Text style={styles.partnerTitle}>{item.name}</Text>
                        <Text style={styles.partnerDesc}>{item.desc}</Text>
                    </View>
                    <Pressable
                        style={({pressed}) => [styles.partnerLink, pressed && styles.partnerLinkPressed]}
                        onPress={() => {
                            if (/^https?:\/\//.test(item.url)) {
                                Linking.openURL(item.url).catch((e) => {
                                    console.warn('Impossible d‘ouvrir le lien : ', e);
                                });
                            }
                        }}
                    >
                        <Text style={styles.partnerLinkText}>Site web</Text>
                    </Pressable>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10
    },
    headerButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#fff',
        borderColor: '#000',
        borderWidth: 3,
        marginRight: 5
    },
    headerButtonPressed: {
        backgroundColor: '#888',
    },
    headerButtonText: {
        color: '#000',
        fontFamily: 'AzenaPremier'
    },
    pageDesc: {
        fontFamily: 'AzenaPremier',
        marginBottom: 10,
        fontSize: 16
    },
    partnerContent: {
        padding: 5,
        backgroundColor: '#FFBD2D',
        borderColor: '#E26900',
        borderWidth: 3,
        flexDirection: 'row',
        marginBottom: 10
    },
    partnerImage: {
        flex: 1,
        borderColor: '#000',
        borderWidth: 1,
        height: 100,
        width: 100,
        padding: 5,
        backgroundColor: '#fff',
        resizeMode: 'contain'
    },
    partnerInfo: {
        flex: 2,
        marginLeft: 5,
        marginRight: 5,
        justifyContent: 'center'
    },
    partnerTitle: {
        fontFamily: 'AzenaPremierBold',
        fontSize: 18,
    },
    partnerDesc: {
        fontFamily: 'AzenaPremier',
        fontSize: 14,
    },
    partnerLink: {
        flex: 3,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#E26900',
        backgroundColor: '#fff',
        borderWidth: 3,
        maxWidth: 100
    },
    partnerLinkPressed: {
        backgroundColor: '#888',
    },
    partnerLinkText: {
        textAlign: 'center',
        fontFamily: "AzenaPremier",
        color: 'black'
    }
})

