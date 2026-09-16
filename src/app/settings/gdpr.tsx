import { View, Text, Pressable, StyleSheet, ScrollView, Image, Linking, Platform } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Legal() {
    const insets = useSafeAreaInsets();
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
                    headerTitle: 'Cookies et données personnelles',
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
        </ScrollView>
    )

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
})
