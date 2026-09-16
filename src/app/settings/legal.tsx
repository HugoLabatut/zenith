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
                    headerTitle: 'Mentions légales',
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
            <View style={styles.source}>
                <Text style={styles.sourceTitle}>React Native</Text>
                <Text style={styles.sourceLicense}>
                    MIT License{"\n\n"}

                    Copyright (c) Meta Platforms, Inc. and affiliates.{"\n\n"}

                    Permission is hereby granted, free of charge, to any person obtaining a copy
                    of this software and associated documentation files (the "Software"), to deal
                    in the Software without restriction, including without limitation the rights
                    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
                    copies of the Software, and to permit persons to whom the Software is
                    furnished to do so, subject to the following conditions:{"\n\n"}

                    The above copyright notice and this permission notice shall be included in all
                    copies or substantial portions of the Software.{"\n\n"}

                    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
                    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
                    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
                    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
                    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
                    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
                    SOFTWARE.
                </Text>
            </View>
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
    source: {
        borderColor: '#000',
        borderWidth: 3,
        padding: 10
    },
    sourceTitle: {
        fontSize: 26,
        fontFamily: 'AzenaPremierBold'
    },
    sourceLicense: {
        fontSize: 14,
        fontFamily: 'AzenaPremier',
        textAlign: 'justify'
    }
})
