import { Stack } from "expo-router";
import { useEffect } from "react";
import { useFonts } from 'expo-font';
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from 'react-native-safe-area-context';


export default function RootLayout() {
    const [loaded] = useFonts({
      AzenaPremier: require("@/assets/fonts/AzenaPremierVF.ttf"),
      AzenaPremierBold: require("@/assets/fonts/AzenaPremier-Bold.otf"),
    });

    useEffect(() => {
      if (loaded) {
        SplashScreen.hideAsync();
      }
    }, [loaded]);

    if (!loaded) {
      return null;
    }
    return(
        <SafeAreaProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
          </Stack>
        </SafeAreaProvider>
    );
}

