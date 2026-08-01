import VideoViewer from '@/components/video_viewer/video_viewer';
import { Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Tab() {
  return(
    <>
      <Stack.Screen />
      <View style={styles.container}>
        <Text style={styles.title}>Regarder zén!th</Text>
        <VideoViewer />
      </View>
      <View style={styles.container}>
        <Text style={styles.title}>Dernières news</Text>
        <Text>Flux du blog ici.</Text>
      </View>
      <View style={styles.container}>
        <Text>Insérer la pub ici.</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 60,
    height: 39,
  },
  title: {
    fontSize: 26,
    marginBottom: 10,
    fontWeight: 'bold',
    fontFamily: "AzenaPremier",
  },
  container: {
    paddingHorizontal: 10,
    padding: 15,
    margin: 10,
    borderColor: '#000000',
    borderWidth: 5
  }
})

