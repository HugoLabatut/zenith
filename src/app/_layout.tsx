import { Stack } from "expo-router";
import { View, Image } from 'react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

function LogoTitle() {
  return (
    <Image style={{ width: 60, height: 39 }} source={require('@/assets/images/znth-logo.png')} />
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    AzenaPremier: require("@/assets/fonts/AzenaPremierVF.ttf"),
    AzenaPremierBold: require("@/assets/fonts/AzenaPremier-Bold.otf")
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerBackground: () => (
          <View
            style={{
              flex: 1,
              backgroundColor: "#F51010",
              borderBottomWidth: 5,
              borderBottomColor: "#000000",
            }}
          />
        ),
        headerTintColor: '#FFF',
        headerTitleAlign: 'center',
        headerShadowVisible: true,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontFamily: 'AzenaPremier'
        }
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }}/>
    </Stack>
  );
}
