import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function Tab() {
    const router = useRouter();
    const params = useLocalSearchParams();

    return(
        <View>
            <Stack.Screen />
            <Text>Programs page</Text>
        </View>
    );
}
