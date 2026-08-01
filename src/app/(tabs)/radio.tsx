import RadioPlayer from '@/components/radio_player/radio_player';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Tab() {
    const router = useRouter();
    const params = useLocalSearchParams();

    return(
        <View>
            <Stack.Screen 
            options={{
              headerStyle: { backgroundColor: '#F95195' },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: { color: '#FFFFFF'}
            }}
            />
            <View style={styles.container}>
              <Text style={styles.title}>ÉCOUTER CLUB 21</Text>
              <RadioPlayer />
            </View>
            <View style={styles.container}>
              <Text style={styles.title}>TITRES RÉCENTS</Text>
              <Text style={styles.text}>Titres récemments joués ici.</Text>
            </View>
            <View style={styles.container}>
              <Text style={styles.title}>LES PODCASTS DE CLUB 21</Text>
              <Text>Liste des podcasts ici ici.</Text>
            </View>
            <View style={styles.container}>
              <Text>Insérer la pub ici.</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  image: {
    width: 60,
    height: 39,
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

