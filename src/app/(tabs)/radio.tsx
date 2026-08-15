import RadioPlayer from '@/components/radio_player/radio_player';
import RadioPreviousTitles from '@/components/radio_player/radio_previous_titles';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { ScrollView, Image, SafeAreaView, StyleSheet, Text, View, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Radio() {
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
          <Text style={styles.pageTitle}>Club 21</Text>
          <View style={styles.block}>
            <Text style={styles.title}>ÉCOUTER CLUB 21</Text>
            <RadioPlayer />
          </View>
          <View style={styles.block}>
            <Text style={styles.title}>CETTE PUBLICITÉ EST UNE SOURCE DE REVENUES POUR NOUS</Text>
            <Text>Publicité.</Text>
          </View>
          <View style={styles.block}>
            <Text style={styles.title}>TITRES RÉCENTS</Text>
            <RadioPreviousTitles />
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
  container: {
    padding: 10,
  },
  image: {
    width: 63,
    height: 39,
    marginBottom: 15
  },
  title: {
    fontSize: 14,
    marginBottom: 6,
    padding: 4,
    fontWeight: 'bold',
    fontFamily: "Impact",
    backgroundColor: '#F95195',
    color: '#FFFFFF'
  },
  text: {
    fontFamily: "Arial"
  },
  block: {
    paddingHorizontal: 1,
    padding: 1,
    marginBottom: 10,
    borderColor: '#6a6969',
    borderWidth: 1
  }
})

