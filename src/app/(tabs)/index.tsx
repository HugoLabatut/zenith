import BlogData from '@/components/blog_data/blog_data';
import ScheduleData from '@/components/schedule_data/schedule_data';
import VideoViewer from '@/components/video_viewer/video_viewer';
import { Stack } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export default function Index() {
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
      <View style={styles.block}>
        <Text style={styles.title}>Regarder zén!th</Text>
        <VideoViewer />
      </View>
      <View style={styles.block}>
        <Text>Publicité.</Text>
      </View>
      <View style={styles.block}>
        <Text style={styles.title}>Dernières news</Text>
        <BlogData />
      </View>
      <View style={styles.block}>
        <Text style={styles.title}>Programmes</Text>
        <ScheduleData />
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
  container: {
    padding: 10,
  },
  title: {
    fontSize: 26,
    marginBottom: 10,
    fontFamily: "AzenaPremierBold",
  },
  block: {
    paddingHorizontal: 10,
    padding: 15,
    marginBottom: 10,
    borderColor: '#000000',
    borderWidth: 5
  }
})

