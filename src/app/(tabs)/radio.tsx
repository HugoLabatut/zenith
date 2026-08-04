import RadioPlayer from '@/components/radio_player/radio_player';
import RadioPreviousTitles from '@/components/radio_player/radio_previous_titles';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, Image, View, ScrollView } from 'react-native';

export default function Tab() {
    const router = useRouter();
    const params = useLocalSearchParams();

    return(
        <ScrollView>
            <Stack.Screen 
            options={{
              headerStyle: { 
                backgroundColor: '#F95195'
              },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: { color: '#FFFFFF'},
              headerTitle: () => <Image source={require('@/assets/images/club21_logo.png')} style={styles.image} />
            }}
            />
            <View style={styles.container}>
              <Text style={styles.title}>ÉCOUTER CLUB 21</Text>
              <RadioPlayer />
            </View>
            <View style={styles.container}>
              <Text style={styles.title}>CETTE PUBLICITÉ EST UNE SOURCE DE REVENUES POUR NOUS</Text>
              <Text>Insérer la pub ici.</Text>
            </View>
            <View style={styles.container}>
              <Text style={styles.title}>TITRES RÉCENTS</Text>
              <RadioPreviousTitles />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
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
  container: {
    paddingHorizontal: 1,
    padding: 1,
    margin: 10,
    borderColor: '#6a6969',
    borderWidth: 1
  }
})

