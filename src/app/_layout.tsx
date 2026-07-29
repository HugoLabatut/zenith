import { Stack } from "expo-router";
import { View, Image } from 'react-native';

function LogoTitle() {
  return (
    <Image style={{ width: 60, height: 39 }} source={require('@/assets/images/znth-logo.png')} />
  );
}


export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackground: () => (
          <View
            style={{
              flex: 1,
              backgroundColor: "#F51010",
              borderBottomWidth: 7,
              borderBottomColor: "#000000",
            }}
          />
        ),
        headerTintColor: '#FFF',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerTitle: () => <LogoTitle /> }}/>
    </Stack>
  );
}
