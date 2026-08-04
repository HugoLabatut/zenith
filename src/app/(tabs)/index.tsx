import VideoViewer from '@/components/video_viewer/video_viewer';
import { Stack } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Tab() {
  return(
    <ScrollView>
      <Stack.Screen 
        options={{
          headerShadowVisible: false,
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { color: '#FFFFFF'},
          headerTitle: () => <Image source={require('@/assets/images/znth-logo.png')} style={styles.image} />,
          headerBackground: () => (
            <View 
              style={{
                flex: 1,
                backgroundColor: '#F51010',
                borderBottomColor: '000000',
                borderBottomWidth: 5
              }}
            />
          ),
        }}
      />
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 60,
    height: 39,
    marginBottom: 15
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

